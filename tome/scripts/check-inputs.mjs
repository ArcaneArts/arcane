import { expect } from '@playwright/test';

export async function checkInputs(page, address) {
  const open = slug => page.goto(`${address}/#/components/${slug}`);
  const dialog = page.getByRole('dialog');
  const reset = () => dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();

  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await open('editable-text');
    await dialog.getByRole('button', { name: /Edit edition title/ }).click();
    const editor = dialog.getByRole('textbox', { name: 'edition title' });
    await expect(editor).toBeFocused();
    await editor.fill('Discard this');
    await editor.press('Escape');
    await expect(dialog.getByRole('button', { name: 'Edit edition title: Untitled edition' })).toBeFocused();
    await dialog.getByRole('button', { name: /Edit edition title/ }).press('Enter');
    await editor.fill('Second edition');
    await editor.press('Enter');
    await expect(dialog.getByRole('button', { name: 'Edit edition title: Second edition' })).toBeFocused();
    await reset();

    await open('search-field');
    const people = dialog.getByRole('list', { name: 'People' });
    const field = dialog.getByRole('searchbox', { name: 'Search people' });
    await field.fill('photo');
    await expect(people.getByRole('listitem')).toHaveCount(1);
    await expect(people).toContainText('Theo Park');
    const clear = dialog.getByRole('button', { name: 'Clear Search people' });
    await clear.click();
    await expect(field).toHaveValue('');
    await expect(field).toBeFocused();
    await expect(clear).toHaveCount(0);
    await field.fill('zebra');
    await expect(dialog.getByText('No one matches')).toBeVisible();
    await dialog.getByRole('button', { name: 'Clear search', exact: true }).click();
    await expect(people.getByRole('listitem')).toHaveCount(4);
    await field.fill('mara');
    await field.press('Escape');
    await expect(field).toHaveValue('');
    await expect(dialog).toBeVisible();
    await dialog.getByLabel('Presentation').selectOption('expandable');
    const reveal = dialog.getByRole('button', { name: 'Search people', exact: true });
    await reveal.click();
    await expect(field).toBeFocused();
    await field.fill('print');
    await expect(people.getByRole('listitem')).toHaveCount(1);
    await field.press('Enter');
    await expect(dialog.getByRole('status')).toHaveText('Searched for print');
    await field.press('Escape');
    await expect(field).toHaveValue('');
    await field.press('Escape');
    await expect(reveal).toBeFocused();
    await expect(dialog).toBeVisible();

    await open('selector');
    const speed = dialog.getByRole('radiogroup', { name: 'Delivery speed' });
    await expect(speed.getByRole('radio', { name: 'Standard' })).toBeChecked();
    await speed.getByRole('radio', { name: 'Express' }).click();
    await expect(dialog.getByRole('status')).toHaveText('Express: 1–2 business days · $12');
    await expect(speed.getByRole('radio', { name: 'Overnight' })).toBeDisabled();
    await speed.getByRole('radio', { name: 'Express' }).press('ArrowRight');
    await expect(speed.getByRole('radio', { name: 'Standard' })).toBeFocused();
    await expect(speed.getByRole('radio', { name: 'Standard' })).toBeChecked();
    await expect(dialog.getByRole('status')).toHaveText('Standard: 3–5 business days · Free');
    await dialog.getByLabel('Presentation').selectOption('cards');
    await dialog.getByRole('radio', { name: /Express/ }).check();
    await expect(dialog.getByRole('status')).toHaveText('Express: 1–2 business days · $12');
    await dialog.getByRole('switch', { name: 'Allow no choice' }).check();
    await dialog.getByLabel('Presentation').selectOption('select');
    await dialog.getByRole('combobox', { name: 'Delivery speed' }).selectOption({ label: 'Decide later' });
    await expect(dialog.getByRole('status')).toHaveText('Delivery speed not chosen yet');
    await reset();
    await expect(dialog.getByRole('radiogroup', { name: 'Delivery speed' }).getByRole('radio', { name: 'Standard' })).toBeChecked();

    await open('form-field');
    await dialog.getByRole('switch', { name: 'Show error' }).check();
    await expect(dialog.getByRole('textbox', { name: 'Edition detail' })).toHaveAccessibleDescription('Set this for the next proof. Review this value before publishing.');
    await dialog.getByLabel('Field type').selectOption('switch');
    await dialog.getByRole('switch', { name: 'Include a cover' }).check();
    await expect(dialog.getByRole('status')).toHaveText('Included');
    await dialog.getByRole('switch', { name: 'Disabled' }).check();
    await expect(dialog.getByRole('switch', { name: 'Include a cover' })).toBeDisabled();
  }
}
