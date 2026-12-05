import { expect } from '@playwright/test';

export async function checkCollections(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/components/collection`);
    const collection = page.getByRole('region', { name: 'Studio records' });
    const positions = () => collection.getByRole('region', { name: 'Proofs' }).getByRole('listitem').evaluateAll(items =>
      items.map(item => { const { x, y, width } = item.getBoundingClientRect(); return { x, y, width }; }));
    const layout = page.getByLabel('Layout', { exact: true });
    const reset = page.getByRole('button', { name: 'Reset parameters and preview' });
    await expect(collection.getByRole('heading', { name: 'Proofs' })).toBeVisible();
    const [listCover, listEndpapers] = await positions();
    expect(listCover.x).toBe(listEndpapers.x);
    await layout.selectOption('grid');
    const [gridCover, gridEndpapers] = await positions();
    expect(gridCover.y).toBe(gridEndpapers.y);
    await layout.selectOption('quilt');
    const [quiltCover, quiltEndpapers] = await positions();
    expect(quiltCover.width).toBeGreaterThan(quiltEndpapers.width);
    await page.getByRole('switch', { name: 'Empty collection' }).check();
    await expect(collection).toHaveText('No production records.');
    await reset.click();
    await expect(collection).toHaveAttribute('data-layout', 'list');

    await page.goto(`${address}/#/components/refresh-region`);
    const feed = page.getByRole('region', { name: 'Proof feed', exact: true });
    const refresh = feed.getByRole('button', { name: 'Refresh', exact: true });
    const more = feed.getByRole('button', { name: 'Load more' });
    await refresh.press('Enter');
    await expect(refresh).toBeFocused();
    await expect(more).toBeDisabled();
    await expect(feed).toContainText('Revised proof 1');
    const failure = page.getByRole('switch', { name: 'Simulate failure' });
    await failure.check();
    await more.click();
    await expect(feed).toContainText('Could not load. Try again.');
    await expect(feed).not.toContainText('Colophon');
    await failure.uncheck();
    await more.click();
    await expect(feed).toContainText('Colophon');
    await more.click();
    await expect(feed).toContainText('No more items.');
    await expect(more).toBeDisabled();
    await reset.click();
    await expect(more).toBeEnabled();
    await expect(feed).not.toContainText('Colophon');
  }
}
