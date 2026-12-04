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
    await dialog.getByLabel('Presentation').selectOption('expandable');
    const reveal = dialog.getByRole('button', { name: 'Search edition titles', exact: true });
    await reveal.click();
    const search = dialog.getByRole('searchbox', { name: 'Search edition titles' });
    await expect(search).toBeFocused();
    await search.fill('guide');
    await expect(dialog.getByRole('listitem')).toHaveCount(1);
    await search.press('Escape');
    await expect(search).toHaveValue('');
    await search.press('Escape');
    await expect(reveal).toBeFocused();

    await open('selector');
    await dialog.getByRole('radio', { name: /Linen/ }).check();
    await expect(dialog.getByRole('status')).toHaveText('Linen');
    await expect(dialog.getByRole('radio', { name: /Kraft/ })).toBeDisabled();
    await dialog.getByLabel('Presentation').selectOption('select');
    await dialog.getByRole('combobox', { name: 'Paper stock' }).selectOption({ label: 'None' });
    await expect(dialog.getByRole('status')).toHaveText('No stock selected');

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
