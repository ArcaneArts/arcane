import { expect } from '@playwright/test';
import { sampleRows } from './check-edge-blur.mjs';

export async function checkCatalogScenes(page, address, { verifyPixels }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(address + '/#/components');
  const button = name => page.getByRole('button', { name, exact: true });
  await button('Grid view').click();
  const first = page.locator('.arc-preview-card').first();
  await first.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await button('Grid view').focus();
  const caption = first.locator('.arc-preview-detail');
  await expect(caption).toHaveCSS('opacity', '0');
  const bounds = await first.boundingBox();
  await first.hover();
  await expect(caption).toHaveCSS('opacity', '1');
  expect(await first.boundingBox()).toEqual(bounds);
  await page.mouse.move(0, 0);
  await first.getByRole('link').focus();
  await expect(caption).toHaveCSS('opacity', '1');
  if (verifyPixels) {
    const fixture = await page.addStyleTag({ content: `
      .catalog-specimen { background: linear-gradient(90deg,#eee 50%,#111 50%) 0 0 / 120px 100% no-repeat,repeating-linear-gradient(90deg,#eee 0 2px,#111 2px 4px); }
      .catalog-specimen > * { visibility: hidden; }
    ` });
    const row = (y, x1, x2) => ({ y: Math.floor(bounds.y + y), left: Math.ceil(bounds.x + x1), right: Math.floor(bounds.x + x2) });
    const [sharp, fine, broad] = await sampleRows(page, [
      row(20, 140, 220), row(bounds.height - 6, 140, 220), row(bounds.height - 6, 30, 90),
    ]);
    expect(sharp).toBeGreaterThan(160);
    expect(broad).toBeGreaterThan(20);
    expect(fine).toBeLessThan(broad / 3);
    await fixture.evaluate(el => el.remove());
  }

  await page.goto(address + '/#/screens');
  await page.getByRole('link', { name: 'Field Library', exact: true }).click();
  await page.setViewportSize({ width: 390, height: 760 });
  const shelves = page.getByRole('navigation', { name: 'Library shelves' });
  await expect(shelves).toHaveAttribute('data-placement', 'tabs');
  const pane = page.getByRole('region', { name: 'Field Library', exact: true });
  await expect(pane).toHaveAttribute('data-content-below', '');
  await pane.evaluate(el => el.scrollTop = 90);
  await expect(pane).toHaveAttribute('data-content-above', '');
  await pane.evaluate(el => el.scrollTop = el.scrollHeight);
  await expect(pane).not.toHaveAttribute('data-content-below', '');
  await page.getByRole('button', { name: /^Tidal marks/ }).click();
  await button('Save edition').click();
  await button('Close dialog').click();
  await shelves.getByRole('button', { name: 'Saved', exact: true }).click();
  await expect(pane.getByRole('listitem')).toHaveCount(1);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(shelves).toHaveAttribute('data-placement', 'sidebar');
  await expect(shelves.getByRole('button', { name: 'Saved' })).toHaveAttribute('aria-current', 'page');
  await shelves.getByRole('button', { name: 'Recent' }).click();
  await expect(pane.getByRole('button', { name: /^Tidal marks/ })).toBeVisible();
  await button('Close playground').click();
  await page.getByRole('link', { name: 'Project Studio', exact: true }).click();
  await button('Collapse sidebar').click();
  await button('Winter reader').press('Enter');
  await button('Expand sidebar').click();
  await button('Find a proof').click();
  const search = page.getByRole('searchbox', { name: 'Find a proof' });
  await search.fill('chapter');
  const proof = page.getByRole('button', { name: /^Chapter opener/ });
  await proof.press('Enter');
  await page.getByRole('navigation', { name: 'Project path' }).getByRole('button', { name: 'Winter reader' }).click();
  await expect(proof).toBeFocused();
  await proof.press('Enter');
  await button('Approve proof').click();
  await expect(proof).toContainText('Approved for press');
  await expect(search).toHaveValue('chapter');
  await page.setViewportSize({ width: 390, height: 760 });
  await button('Open projects').click();
  await expect(button('Winter reader')).toHaveAttribute('aria-current', 'page');
  await button('Press journal').click();
  await expect(page.getByRole('button', { name: /^Cover story/ })).toBeVisible();
}
