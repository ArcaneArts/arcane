import { expect } from '@playwright/test';

export async function checkActions(page, address) {
  const open = slug => page.goto(`${address}/#/components/${slug}`);
  const dialog = page.getByRole('dialog');

  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await open('action-button');
    const pin = dialog.getByRole('button', { name: 'Pin proof' });
    await pin.press('Space');
    await expect(pin).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(pin).toHaveAttribute('aria-pressed', 'false');

    await open('floating-actions');
    const trigger = dialog.getByRole('button', { name: 'New', exact: true });
    const proof = dialog.getByRole('button', { name: 'Proof', exact: true });
    await trigger.click();
    await proof.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await proof.click();
    await expect(dialog.getByRole('status')).toHaveText('Proof created');

    await open('tabbed');
    const tabs = dialog.getByRole('tablist', { name: 'Proof views' });
    const note = dialog.getByRole('textbox', { name: 'Proof note' });
    await dialog.getByRole('switch', { name: 'Keep mounted' }).check();
    await tabs.getByRole('tab', { name: 'Proof', exact: true }).press('ArrowRight');
    await note.fill('Retain this');
    await tabs.getByRole('tab', { name: 'Proof', exact: true }).click();
    await expect(note).not.toBeVisible();
    await tabs.getByRole('tab', { name: 'Notes', exact: true }).click();
    await expect(note).toHaveValue('Retain this');

    await open('card');
    await dialog.getByLabel('Variant').selectOption('dashed');
    await expect(dialog.locator('.arc-card')).toHaveCSS('border-top-style', 'dashed');
    await dialog.getByRole('button', { name: 'Pin edition' }).click();
    await expect(dialog.getByText('Pinned to your desk')).toBeVisible();

    await open('tile');
    await dialog.getByLabel('Mode').selectOption('checkbox');
    const checkbox = dialog.getByRole('checkbox', { name: /Proof visible/ });
    await expect(checkbox).toBeChecked({ indeterminate: true });
    await checkbox.press('Space');
    await expect(checkbox).toBeChecked();
    await expect(dialog.getByRole('status')).toHaveText('All reviewers');
  }
}
