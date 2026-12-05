import { readFile } from 'node:fs/promises';
import { chromium, webkit, expect } from '@playwright/test';
import { preview } from 'vite';
import { checkEdgeBlur } from './check-edge-blur.mjs';
import { checkLayout, checkSectionAndForm } from './check-layout.mjs';
import { checkInputs } from './check-inputs.mjs';
import { checkActions } from './check-actions.mjs';
import { checkDateTimeDialog, checkDialogs, checkSelectionDialogs } from './check-dialogs.mjs';
import { checkMenus, checkTouchMenu, checkTouchRowMenu } from './check-menus.mjs';
import { checkNavigation } from './check-navigation.mjs';
import { checkThread } from './check-thread.mjs';
import { checkCollections } from './check-collections.mjs';
import { checkOrder } from './check-order.mjs';
import { checkContent } from './check-content.mjs';
import { checkImageEffects } from './check-image-effects.mjs';
import { checkAnimatedSurface } from './check-animated-surface.mjs';
import { checkProofLab } from './check-proof-lab.mjs';
import { checkAgent } from './check-agent.mjs';
import { checkInbox, checkTouchInbox } from './check-inbox.mjs';

async function checkTouchDismissal(browser, address) {
  const page = await browser.newPage({ viewport: { width: 390, height: 600 }, hasTouch: true, reducedMotion: 'reduce' });
  try {
    await page.goto(`${address}/#/components`);
    await page.getByRole('link', { name: 'Button', exact: true }).tap();
    const dialog = page.getByRole('dialog');
    const touch = await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 175, y: 32 }] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 178, y: 155 }] });
    await expect.poll(async () => (await dialog.boundingBox()).y).toBeGreaterThan(100);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(dialog).toHaveCount(0);
    await page.goto(`${address}/#/components/confirm-dialog`);
    const opener = page.getByRole('button', { name: 'Delete proof' });
    await opener.tap();
    const confirmation = page.getByRole('dialog', { name: 'Delete proof?' });
    const handle = await confirmation.locator('.arc-dialog-handle').boundingBox();
    expect(handle).not.toBeNull();
    const point = { x: Math.round(handle.x + handle.width / 2), y: Math.round(handle.y + handle.height / 2) };
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x + 2, y: point.y + 100 }] });
    await expect.poll(async () => (await confirmation.boundingBox()).y).toBeGreaterThan(point.y + 60);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(confirmation).toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText('Proof still on desk');
    await checkTouchMenu(page, address, touch);
    await checkTouchRowMenu(page, address, touch);
    await checkTouchInbox(page, address, touch);
  } finally { await page.close(); }
}

async function check(browserType, address) {
  const browser = await browserType.launch();
  try {
    await checkAgent(browser, address);
    const page = await browser.newPage({ viewport: { width: 1240, height: 720 }, colorScheme: 'light' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const button = name => page.getByRole('button', { name, exact: true });
    const link = name => page.getByRole('link', { name, exact: true });
    const tab = name => page.getByRole('tab', { name, exact: true });
    const go = path => page.goto(`${address}/#/${path}`);
    const search = page.getByRole('banner').getByRole('searchbox');
    const dialog = page.getByRole('dialog');
    const close = button('Close playground');
    const cards = page.locator('.entry-card a');

    await page.goto(address);
    expect((await cards.allTextContents()).slice(0, 5)).toEqual(['Button', 'Menu', 'List Tile', 'Bottom Tab Bar', 'Sidebar']);
    const [firstRow, secondRow] = await page.locator('.entry-card').evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
    expect(secondRow).toBeGreaterThan(firstRow);
    await expect(page.locator('.entry-art')).toHaveCount(0);
    await expect(page.getByRole('progressbar')).toHaveCount(0);
    await page.keyboard.press('/');
    await expect(search).toBeFocused();
    await search.fill('progress feedback');
    await expect(cards).toHaveCount(1);
    await link('Fancy Progress').press('Enter');
    await expect(dialog).toHaveAccessibleName('Fancy Progress');
    await expect(dialog.getByRole('heading', { name: 'Fancy Progress' })).toBeFocused();
    await expect(dialog.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '64');
    await expect(search).toHaveCount(0);
    await page.keyboard.press(browserType === webkit ? 'Alt+Tab' : 'Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(link('Fancy Progress')).toBeFocused();
    await expect(search).toHaveValue('progress feedback');
    await page.goForward();
    await expect(dialog).toHaveAccessibleName('Fancy Progress');
    await page.goBack();
    await expect(link('Fancy Progress')).toBeFocused();

    await search.fill('no such component');
    await button('Clear filters').click();
    await button('Showcase').click();
    await expect(cards).toHaveCount(2);
    await link('Specimen Frame').click();
    await page.getByLabel('Pattern', { exact: true }).selectOption('plain');
    await expect(dialog.getByRole('region', { name: 'Frame sample' })).toHaveAttribute('data-pattern', 'plain');
    await close.click();
    await expect(cards).toHaveCount(2);
    await expect(button('Showcase')).toHaveAttribute('aria-pressed', 'true');
    await button('All').click();
    await link('Cycle Button').click();
    await expect(page).toHaveURL(/#\/components\/cycle-button$/);
    await button('View: Grid. Next: List').press('Space');
    await expect(dialog.getByRole('list', { name: 'List layout' })).toBeVisible();
    await tab('Preview').press('ArrowRight');
    await expect(tab('Example code')).toBeFocused();
    await tab('Preview').click();
    await expect(button('View: List. Next: Gallery')).toBeVisible();
    await page.getByRole('switch', { name: 'Disabled' }).check();
    await expect(button('View: List. Next: Gallery')).toBeDisabled();
    await button('Reset parameters and preview').click();
    await expect(button('View: Grid. Next: List')).toBeEnabled();
    await page.mouse.click(8, 8);
    await expect(dialog).toHaveCount(0);

    const entries = new URL('../entries/', import.meta.url);
    for (const section of ['components', 'screens']) {
      await go(section);
      if (section === 'components') await button('All').click();
      await cards.first().waitFor({ state: 'attached' });
      for (const path of await cards.evaluateAll(items => items.map(anchor => anchor.hash.slice(2)))) {
        const slug = path.split('/').at(-1);
        await go(path);
        await expect(dialog).toBeVisible();
        await tab('Example code').click();
        expect(await dialog.getByRole('tabpanel', { name: 'Example code' }).locator('pre code').textContent()).toBe(await readFile(new URL(`${slug}/Example.tsx`, entries), 'utf8'));
        await tab('Documentation').click();
        await expect(dialog.locator('.prose p').first()).toBeVisible();
        await close.click();
        await expect(page).toHaveURL(new RegExp(`#/${section}$`));
      }
    }

    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(9, 9, 10)');
    await button('Theme: System. Next: Light').click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await button('Theme: Light. Next: Dark').click();
    await page.reload();
    await expect(button('Theme: Dark. Next: System')).toBeVisible();

    await page.setViewportSize({ width: 390, height: 500 });
    await go('components');
    await page.evaluate(() => window.scrollTo(0, 300));
    expect((await search.boundingBox()).y).toBeGreaterThan(0);
    expect((await page.getByRole('banner').boundingBox()).y).toBe(0);
    const library = page.getByRole('navigation', { name: 'Library' });
    const navBox = await library.boundingBox();
    expect(navBox.y + navBox.height).toBe(500);
    const lastCard = cards.last();
    await lastCard.evaluate(anchor => anchor.scrollIntoView({ block: 'end' }));
    const scrollBeforeOpen = await page.evaluate(() => scrollY);
    await lastCard.click();
    await expect(dialog).toBeVisible();
    expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 500 });
    await close.click();
    await expect(lastCard).toBeFocused();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(scrollBeforeOpen);
    await library.getByRole('link', { name: 'Screens' }).click();
    await expect(cards.first()).toHaveText('Inbox');
    await expect(cards.last()).toHaveText('Proof Lab');
    await expect(page.getByRole('main')).toBeFocused();
    await expect(search).toHaveAccessibleName('Search screens');
    await link('Print Queue').click();
    await button('Print one sheet').click();
    await expect(dialog.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '25');
    await page.goBack();
    await link('Reading Desk').click();
    await button('Next chapter').click();
    await expect(dialog.getByRole('heading', { name: 'Focus and selection' })).toBeVisible();
    await button('Reading note').click();
    await expect(button('Reading note')).toHaveAttribute('aria-expanded', 'true');
    await dialog.evaluate(element => element.scrollTo(0, 300));
    expect((await close.boundingBox()).y).toBeLessThan(32);
    expect(await dialog.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    await close.click();
    await expect(link('Reading Desk')).toBeFocused();
    await go('components/edge-blur');
    const sample = dialog.getByRole('region', { name: 'Scrollable blur sample' });
    await expect(sample.locator('.arc-edge-blur')).toHaveAttribute('data-edge', 'top');
    await dialog.getByLabel('Edge', { exact: true }).selectOption('bottom');
    await dialog.getByRole('slider', { name: 'Tint (%)' }).press('End');
    await expect(sample.locator('.arc-edge-blur')).toHaveAttribute('data-edge', 'bottom');
    await expect(sample.locator('.arc-edge-blur')).toHaveCSS('--arc-edge-tint', '85%');
    await button('Reset parameters and preview').click();
    await expect(sample.locator('.arc-edge-blur')).toHaveCSS('--arc-edge-tint', '58%');
    await expect(sample.locator('.arc-edge-blur')).toHaveAttribute('data-edge', 'top');
    await go('guide');
    await link('legacy migration map').click();
    await expect(page.getByRole('heading', { name: 'Legacy migration map' })).toBeVisible();
    await expect(page.getByRole('table').first()).toBeVisible();
    await link('Edge Blur').click();
    await expect(dialog).toHaveAccessibleName('Edge Blur');
    await checkLayout(page, address);
    await checkInputs(page, address);
    await checkActions(page, address);
    await checkSectionAndForm(page, address);
    await checkDialogs(page, address);
    await checkDateTimeDialog(page, address);
    await checkSelectionDialogs(page, address);
    await checkMenus(page, address);
    await checkNavigation(page, address, { verifyPixels: browserType === chromium });
    await checkThread(page, address);
    await checkCollections(page, address);
    await checkOrder(page, address);
    await checkContent(page, address);
    await checkImageEffects(page, address, { verifyBlurPixels: browserType === chromium });
    await checkAnimatedSurface(page, address);
    await checkProofLab(page, address);
    await checkInbox(page, address, { verifyPixels: browserType === chromium });
    expect(errors).toEqual([]);
    if (browserType === chromium) await checkTouchDismissal(browser, address);
    await checkEdgeBlur(browser, address, { verifyPixels: browserType === chromium });
    console.log(`${browserType.name()}: grid, search, playgrounds, routing, themes and screen demos passed.`);
  } finally { await browser.close(); }
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
try {
  const { port } = server.httpServer.address();
  for (const browser of [chromium, webkit]) await check(browser, `http://127.0.0.1:${port}`);
} finally { await server.close(); }
