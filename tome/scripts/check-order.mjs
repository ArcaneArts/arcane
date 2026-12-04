import { expect } from '@playwright/test';

export async function checkOrder(page, address) {
  const reset = page.getByRole('button', { name: 'Reset parameters and preview' });
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/components/card-carousel`);
    const carousel = page.getByRole('region', { name: 'Print proofs' });
    const slides = carousel.getByRole('list', { name: 'Slides' });
    const position = carousel.getByRole('status');
    await slides.press('ArrowRight');
    await expect(position).toHaveText('2 / 4');
    await slides.press('End');
    await expect(position).toHaveText('4 / 4');
    await expect(carousel.getByRole('button', { name: 'Next slide' })).toBeDisabled();
    await carousel.getByRole('button', { name: 'Previous slide' }).click();
    await expect(position).toHaveText('3 / 4');
    await page.getByRole('switch', { name: 'Artwork parallax' }).uncheck();
    await expect(carousel).toHaveAttribute('data-parallax', 'false');
    await reset.click();
    await expect(position).toHaveText('1 / 4');

    await page.goto(`${address}/#/components/reorderable-list`);
    const list = page.getByRole('list', { name: 'Proof order' });
    const move = list.getByRole('button', { name: 'Move Cover proof down' });
    const rows = list.getByRole('listitem');
    await move.press('Enter');
    await expect(rows.nth(1)).toContainText('Cover proof');
    await expect(move).toBeFocused();
    await expect(list.getByRole('button', { name: 'Move Colophon down' })).toBeDisabled();
    await page.getByRole('switch', { name: 'Lock first signature' }).uncheck();
    await page.getByLabel('Reorder mode').selectOption('swap');
    if (width === 1240 && page.context().browser()?.browserType().name() === 'chromium') {
      await rows.nth(1).locator('[draggable]').dragTo(rows.last());
      await expect(rows.last()).toContainText('Cover proof');
      await expect(rows.nth(1)).toContainText('Paper sample');
    } else {
      await list.getByRole('button', { name: 'Move Colophon down' }).click();
      await expect(rows.nth(3)).toContainText('Colophon');
    }
    await reset.click();
    await expect(rows.first()).toContainText('Cover proof');
    await expect(rows.nth(3)).toContainText('Locked');
  }
}
