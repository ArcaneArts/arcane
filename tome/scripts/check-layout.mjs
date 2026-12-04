import { expect } from '@playwright/test';

export async function checkLayout(page, address) {
  const open = slug => page.goto(`${address}/#/components/${slug}`);
  const dialog = page.getByRole('dialog');
  const reset = () => dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();

  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await open('flow');
    const flow = dialog.locator('.arc-flow');
    await dialog.getByLabel('Arrangement').selectOption('stack');
    await expect(flow).toHaveCSS('display', 'grid');
    await dialog.getByLabel('Arrangement').selectOption('column');
    await dialog.getByRole('slider', { name: 'Gap' }).press('End');
    await expect(flow).toHaveCSS('gap', '24px');
    await reset();
    await expect(flow).toHaveCSS('flex-wrap', 'wrap');

    await open('gutter');
    const gutter = dialog.locator('.arc-gutter');
    expect(Number.parseFloat(await gutter.evaluate(element => getComputedStyle(element).paddingInlineStart))).toBeGreaterThan(0);
    await dialog.getByRole('switch', { name: 'Enabled' }).uncheck();
    await expect(gutter).toHaveCSS('padding-inline-start', '0px');

    await open('fancy-icon');
    const icon = dialog.getByRole('img', { name: 'Layers' });
    await dialog.getByRole('slider', { name: 'Icon size' }).press('End');
    await expect(icon).toHaveCSS('width', '56px');
    await dialog.getByLabel('Tone').selectOption('neutral');
    await expect(icon).toHaveAttribute('data-tone', 'neutral');

    await open('empty-state');
    await dialog.getByRole('button', { name: 'Create draft' }).press('Space');
    await expect(dialog.getByText('Draft created', { exact: true })).toBeVisible();
    await reset();
    await expect(dialog.getByText('No drafts yet', { exact: true })).toBeVisible();
    await dialog.getByRole('switch', { name: 'Show action' }).uncheck();
    await expect(dialog.getByRole('button', { name: 'Create draft' })).toHaveCount(0);

    await open('button-panel');
    const proof = dialog.getByRole('group', { name: 'Proof actions' });
    await proof.getByRole('button', { name: 'Preview proof' }).press('Enter');
    await expect(dialog.getByText('Preview opened', { exact: true })).toBeVisible();
    await dialog.getByRole('switch', { name: 'Allow export' }).uncheck();
    await expect(proof.getByRole('button', { name: 'Export' })).toBeDisabled();
    await reset();
    await expect(proof.getByRole('button', { name: 'Export' })).toBeEnabled();
  }
}
