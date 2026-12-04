import { readFile } from 'node:fs/promises';
import { chromium, webkit, expect } from '@playwright/test';
import { preview } from 'vite';

async function check(browserType, address) {
  const browser = await browserType.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1240, height: 850 }, colorScheme: 'light' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const button = name => page.getByRole('button', { name, exact: true });
    const tab = name => page.getByRole('tab', { name, exact: true });
    const go = path => page.goto(`${address}/#/${path}`);
    const search = page.getByRole('searchbox');
    await go('components');
    await page.keyboard.press('/');
    await expect(search).toBeFocused();
    await search.fill('progress');
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '64');
    await search.fill('no such component');
    await button('Clear filters').click();
    await button('Showcase').click();
    await button('Specimen Frame Showcase').click();
    await page.getByLabel('Pattern', { exact: true }).selectOption('plain');
    await expect(page.getByRole('region', { name: 'Frame sample' })).toHaveAttribute('data-pattern', 'plain');
    await button('All').click();
    await button('Cycle Button Input').click();
    await button('View: Grid. Next: List').press('Space');
    await expect(page.getByRole('list', { name: 'List layout' })).toBeVisible();
    await tab('Preview').press('ArrowRight');
    await expect(tab('Example code')).toBeFocused();
    await tab('Preview').click();
    await expect(button('View: List. Next: Gallery')).toBeVisible();
    await page.getByRole('switch', { name: 'Disabled' }).check();
    await expect(button('View: List. Next: Gallery')).toBeDisabled();
    await button('Reset parameters and preview').click();
    await expect(button('View: Grid. Next: List')).toBeEnabled();
    await page.getByRole('link', { name: 'Open Cycle Button playground' }).click();
    await expect(page).toHaveURL(/#\/components\/cycle-button$/);

    const entries = new URL('../entries/', import.meta.url);
    for (const section of ['components', 'screens']) {
      await go(section);
      const links = page.locator('.entry-index a.narrow-row');
      await links.first().waitFor({ state: 'attached' });
      for (const path of await links.evaluateAll(items => items.map(link => link.hash.slice(2)))) {
        const slug = path.split('/').at(-1);
        await go(path);
        await tab('Example code').click();
        expect(await page.locator('pre code').textContent()).toBe(await readFile(new URL(`${slug}/Example.tsx`, entries), 'utf8'));
        await tab('Documentation').click();
        await expect(page.locator('.prose h2').first()).toBeVisible();
      }
    }

    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveClass(/dark/);
    await button('Theme: System. Next: Light').click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await button('Theme: Light. Next: Dark').click();
    await page.reload();
    await expect(button('Theme: Dark. Next: System')).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('navigation', { name: 'Library', exact: true }).getByRole('link', { name: 'Screens' }).click();
    await page.getByRole('link', { name: 'Print Queue Workflow' }).click();
    await button('Print one sheet').click();
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '25');
    await page.goBack();
    await page.getByRole('link', { name: 'Reading Desk Reader' }).click();
    await button('Next chapter').click();
    await expect(page.getByRole('heading', { name: 'Focus and selection' })).toBeVisible();
    await button('Reading note').click();
    await expect(button('Reading note')).toHaveAttribute('aria-expanded', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    console.log(`${browserType.name()}: workbench, keyboard, themes, mobile navigation and screen demos passed.`);
  } finally { await browser.close(); }
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
try {
  const { port } = server.httpServer.address();
  for (const browser of [chromium, webkit]) await check(browser, `http://127.0.0.1:${port}`);
} finally { await server.close(); }
