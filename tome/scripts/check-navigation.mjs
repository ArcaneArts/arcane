import { expect } from '@playwright/test';
import { sampleRows } from './check-edge-blur.mjs';

export async function checkNavigation(page, address, { verifyPixels }) {
  for (const width of [390, 1240]) {
    await page.setViewportSize({ width, height: 720 });
    for (const slug of ['sidebar', 'bottom-tab-bar']) {
      await page.goto(`${address}/#/components/${slug}`);
      const nav = page.getByRole('navigation', { name: 'Mail folders' });
      await nav.getByRole('button', { name: 'Starred' }).press('Enter');
      await expect(page.getByRole('region', { name: 'Starred', exact: true })).toBeVisible();
      await expect(nav.getByRole('button', { name: 'Inbox, 2', exact: true })).toBeVisible();
      await nav.getByRole('button', { name: 'Archive' }).click();
      await expect(page.getByRole('region', { name: 'Archive', exact: true }).getByText('Nothing archived')).toBeVisible();
      await page.getByRole('switch', { name: 'Unread counts' }).uncheck();
      await expect(nav.getByRole('button', { name: 'Inbox', exact: true })).toBeVisible();
      await expect(nav.getByRole('button', { name: 'Archive' })).toHaveAttribute('aria-current', 'page');
      await page.getByRole('switch', { name: slug === 'sidebar' ? 'Icon rail' : 'Disable archive' }).check();
      if (slug === 'sidebar') {
        const inbox = nav.getByRole('button', { name: 'Inbox', exact: true });
        await expect(inbox).toHaveAttribute('aria-expanded', 'false');
        await expect(nav.getByRole('button', { name: 'Starred' })).toHaveCount(0);
        await inbox.press('Enter');
        await expect(inbox).toHaveAttribute('aria-expanded', 'true');
        await nav.getByRole('button', { name: 'Starred' }).press('Enter');
        await expect(nav.getByRole('button', { name: 'Starred' })).toHaveAttribute('aria-current', 'page');
        await inbox.press('Enter');
        await expect(inbox).toHaveAttribute('aria-current', 'page');
        await inbox.hover();
        await expect(page.getByRole('tooltip')).toHaveText('Inbox');
      }
      else await expect(nav.getByRole('button', { name: 'Archive' })).toBeDisabled();
      await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
      await expect(nav.getByRole('button', { name: 'Inbox, 2', exact: true })).toHaveAttribute('aria-current', 'page');
    }
  }
  const navigation = page.getByRole('navigation', { name: 'Print studio' });
  const collapse = page.getByRole('button', { name: 'Collapse sidebar' });
  const open = page.getByRole('button', { name: 'Open print studio' });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(`${address}/#/components/adaptive-navigation`);
  await expect(collapse).toBeVisible();
  await expect(navigation).toHaveCount(1);
  const sidebar = navigation.locator('../..');
  const expanded = await sidebar.boundingBox();
  await collapse.press('Enter');
  await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeFocused();
  expect((await sidebar.boundingBox()).width).toBeLessThan(expanded.width);
  await navigation.getByRole('button', { name: 'Press' }).press('Enter');
  await expect(navigation.getByRole('button', { name: 'Press' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('button', { name: 'Star Press' }).click();
  await page.getByLabel('Sidebar side', { exact: true }).selectOption('end');
  expect((await sidebar.boundingBox()).x).toBeGreaterThan(expanded.x);
  await page.getByLabel('Wide navigation', { exact: true }).selectOption('drawer');
  await open.click();
  const drawer = page.getByRole('dialog', { name: 'Print studio' });
  await expect(drawer.getByRole('heading')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await navigation.getByRole('button', { name: 'Desk' }).click();
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Desk', exact: true })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 720 });
  await expect(open).toHaveCount(0);
  await expect(navigation).toHaveAttribute('data-placement', 'tabs');
  await navigation.getByRole('button', { name: 'Press' }).click();
  await expect(page.getByRole('button', { name: 'Star Press' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByLabel('Narrow navigation', { exact: true }).selectOption('drawer');
  await open.click();
  await navigation.getByRole('button', { name: 'Archive' }).click();
  await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
  await expect(navigation.getByRole('button', { name: 'Desk' })).toHaveAttribute('aria-current', 'page');

  await page.goto(`${address}/#/components/screen-layout`);
  await page.getByRole('dialog').evaluate(dialog => Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)));
  const region = page.getByRole('region', { name: 'Production schedule', exact: true });
  const top = region.locator('.arc-screen-bar[data-edge=top]');
  const bottom = region.locator('.arc-screen-bar[data-edge=bottom]');
  await region.scrollIntoViewIfNeeded();
  const [firstTop, firstBottom] = await Promise.all([top.boundingBox(), bottom.boundingBox()]);
  await region.evaluate(element => { element.scrollTop = 65; });
  expect(await top.boundingBox()).toEqual(firstTop);
  expect(await bottom.boundingBox()).toEqual(firstBottom);
  for (const bar of [top, bottom]) {
    await expect(bar.locator('.arc-edge-blur-band').last()).toHaveCSS('backdrop-filter', 'blur(16px)');
  }
  if (verifyPixels) {
    const fixture = await page.addStyleTag({ content: `
      .screen-specimen .arc-screen-body {
        background: linear-gradient(90deg, #eee 50%, #111 50%) 0 0 / 144px 100% no-repeat,
          repeating-linear-gradient(90deg, #eee 0 2px, #111 2px 4px) 170px 0;
      }
      .screen-specimen-rows, .screen-specimen-bar { visibility: hidden; }
    ` });
    for (const [box, direction] of [[firstTop, 1], [firstBottom, -1]]) {
      const x = Math.ceil(box.x);
      const middle = Math.floor(box.y + box.height / 2);
      const edge = direction === 1 ? box.y + box.height : box.y;
      const [detail, backdrop, feather, outside] = await sampleRows(page, [
        { y: middle, left: x + 215, right: x + 280 },
        { y: middle, left: x + 38, right: x + 107 },
        { y: Math.floor(edge + direction * 12), left: x + 215, right: x + 280 },
        { y: Math.floor(edge + direction * 42), left: x + 215, right: x + 280 },
      ]);
      expect(backdrop).toBeGreaterThan(35);
      expect(detail).toBeLessThan(backdrop / 3);
      expect(feather).toBeLessThan(outside - 25);
      expect(outside).toBeGreaterThan(150);
    }
    await fixture.evaluate(node => node.remove());
  }
  await page.getByRole('button', { name: 'Next stage' }).click();
  await page.getByLabel('Body mode', { exact: true }).selectOption('fill');
  await expect(region.getByRole('heading', { name: 'Proofing' })).toBeVisible();
  await page.getByRole('switch', { name: 'Footer' }).uncheck();
  await expect(bottom).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
  await expect(region.getByRole('listitem').first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('tab', { name: 'Example code' }).click();
  await expect(page.getByRole('region', { name: 'Example source' })).toContainText('<ScreenLayout');
  await page.getByRole('tab', { name: 'Documentation' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('Give its parent a definite height.');
}
