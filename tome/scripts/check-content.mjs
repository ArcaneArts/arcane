import { expect } from '@playwright/test';

export async function checkContent(page, address) {
  const reset = page.getByRole('button', { name: 'Reset parameters and preview' });
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/components/data-table`);
    const table = page.getByRole('table', { name: 'Proof schedule' });
    const rows = table.locator('tbody tr');
    const sort = table.getByRole('button', { name: 'Sheets' });
    await sort.press('Enter');
    await expect(rows.first()).toContainText('Colophon');
    await expect(table.locator('th[aria-sort=ascending]')).toContainText('Sheets');
    await sort.press('Enter');
    await expect(rows.first()).toContainText('First signature');
    await expect(table.locator('th[aria-sort=descending]')).toContainText('Sheets');
    const all = table.getByRole('checkbox', { name: 'Select all rows' });
    await table.getByRole('checkbox', { name: 'Select Cover' }).check();
    await expect(all).toHaveJSProperty('indeterminate', true);
    await all.check();
    await expect(table.locator('tbody tr[data-selected=true]')).toHaveCount(6);
    const region = page.getByRole('region', { name: 'Proof schedule' });
    const measured = await region.evaluate(element => {
      element.scrollTop = element.scrollHeight;
      element.scrollLeft = element.scrollWidth;
      const bounds = element.getBoundingClientRect();
      const header = element.querySelectorAll('th')[1].getBoundingClientRect();
      return { top: header.top - bounds.top, left: header.left - bounds.left, scrollLeft: element.scrollLeft, scrollTop: element.scrollTop };
    });
    expect(measured.scrollTop).toBeGreaterThan(0);
    expect(Math.abs(measured.top)).toBeLessThan(2);
    if (width === 390) expect(measured.scrollLeft).toBeGreaterThan(0);
    expect(Math.abs(measured.left - 46)).toBeLessThan(2);
    await page.getByRole('switch', { name: 'Sortable columns' }).uncheck();
    await expect(table.locator('tfoot')).toContainText('176');
    await page.getByRole('switch', { name: 'No data' }).check();
    await expect(table.getByText('No rows.')).toBeVisible();
    await expect(all).toBeDisabled();
    await reset.click();
    await expect(all).not.toBeChecked();
    await expect(rows.first()).toContainText('Cover');

    await page.goto(`${address}/#/components/image-view`);
    const image = page.locator('.arc-image-view');
    await page.getByLabel('Source', { exact: true }).selectOption('loading');
    await expect(image).toHaveAttribute('aria-busy', 'true');
    await expect(image.locator('.arc-image-preview')).toBeVisible();
    await page.getByRole('switch', { name: 'Blurred preview' }).uncheck();
    await expect(image.locator('img')).toHaveCount(0);
    await page.getByLabel('Source', { exact: true }).selectOption('broken');
    await expect(image.getByText('Image unavailable.')).toBeVisible();
    await page.getByRole('switch', { name: 'Hide on error' }).check();
    await expect(image).toHaveCount(0);
    await reset.click();
    await expect(image).toHaveAttribute('data-state', 'loaded');
    expect(await image.locator('img').evaluate(node => node.naturalWidth)).toBeGreaterThan(0);

    await page.goto(`${address}/#/components/markdown-view`);
    const markdown = page.getByRole('region', { name: 'Proof note' });
    await expect(markdown.getByRole('link', { name: 'screen layout' })).toHaveAttribute('href', '#/components/screen-layout');
    const sample = page.getByLabel('Sample', { exact: true });
    await sample.selectOption('table');
    await expect(markdown.getByRole('table')).toContainText('1.28');
    await expect(markdown.getByRole('checkbox').first()).toBeChecked();
    await expect(markdown.getByRole('img')).toHaveCount(0);
    await page.getByRole('switch', { name: 'Load Markdown images' }).check();
    await expect(markdown.getByRole('img', { name: 'Registration marks' })).toBeVisible();
    await sample.selectOption('raw HTML');
    await expect(markdown.locator('iframe')).toHaveCount(0);
    await expect(markdown.getByRole('link')).toHaveCount(0);
    await expect(markdown.getByText('Unsafe link', { exact: true })).toBeVisible();
    await reset.click();
    await expect(markdown.getByRole('heading', { name: 'Press notes' })).toBeVisible();
  }
}
