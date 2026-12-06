import { expect } from '@playwright/test';

export async function checkActions(page, address) {
  const open = slug => page.goto(`${address}/#/components/${slug}`);
  const dialog = page.getByRole('dialog');

  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await open('action-button');
    const status = dialog.getByRole('status');
    const important = dialog.getByRole('button', { name: 'Mark important' });
    const send = dialog.getByRole('button', { name: 'Send reply' });
    for (const button of [send, important, dialog.getByRole('button', { name: 'Save draft' })]) {
      await page.mouse.move(0, 0);
      const restingFill = await button.evaluate(node => getComputedStyle(node).backgroundColor);
      await button.hover();
      await expect(button).toHaveCSS('background-color', restingFill);
    }
    await important.press('Space');
    await expect(important).toHaveAttribute('aria-pressed', 'true');
    await dialog.getByRole('button', { name: 'Save draft' }).press('Enter');
    await expect(status).toHaveText('Draft saved · Marked important');
    await dialog.getByRole('switch', { name: 'Offline (disable Send)' }).check();
    await expect(send).toBeDisabled();
    await expect(send).toHaveAccessibleDescription(/You’re offline/);
    await send.click({ force: true });
    await expect(status).toHaveText('Draft saved · Marked important');
    await dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(important).toHaveAttribute('aria-pressed', 'false');
    await expect(send).toBeEnabled();
    await expect(status).toHaveText('Draft not saved');
    await send.click();
    await expect(status).toHaveText('Reply sent');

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
    const rows = dialog.getByRole('list', { name: 'Messages' });
    const star = rows.getByRole('button', { name: 'Star Thursday proofs' });
    await star.press('Enter');
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.getByRole('status')).toHaveText('2 unread · 2 starred');
    const row = rows.getByRole('button', { name: /^Mara Lin/ });
    await row.press('Enter');
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    await expect(row).toHaveAttribute('aria-current', 'true');
    await expect(dialog.getByRole('status')).toHaveText('Opened Thursday proofs · 2 starred');
    await dialog.getByLabel('Mode').selectOption('checkbox');
    const all = dialog.getByRole('checkbox', { name: 'All messages' });
    await expect(all).toBeChecked({ indeterminate: true });
    await all.press('Space');
    await expect(dialog.getByRole('status')).toHaveText('3 selected');
    await dialog.getByRole('checkbox', { name: /^Theo Park/ }).uncheck();
    await expect(all).toBeChecked({ indeterminate: true });
    await dialog.getByLabel('Mode').selectOption('plain');
    await dialog.getByRole('button', { name: 'Manage storage' }).click();
    await expect(dialog.getByRole('status')).toHaveText('Manage storage opened');
    await dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(dialog.getByRole('status')).toHaveText('2 unread · 1 starred');
  }
}
