import { expect } from '@playwright/test';

export async function checkDialogs(page, address) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const nextControl = page.context().browser()?.browserType().name() === 'webkit' ? 'Alt+Tab' : 'Tab';
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await page.goto(`${address}/#/components/adaptive-dialog`);
    const openDetails = page.getByRole('button', { name: 'Open proof details' });
    await openDetails.click();
    const details = page.getByRole('dialog', { name: 'Proof details' });
    await expect(details.getByRole('heading')).toBeFocused();
    const bounds = await details.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds.y + bounds.height).toBeCloseTo(width === 390 ? 680 : (680 + bounds.height) / 2, 0);
    await details.evaluate(element => { element.scrollTop = 220; });
    await expect(details.getByRole('button', { name: 'Done' })).toBeInViewport();
    await expect(details.getByRole('heading')).toBeInViewport();
    await page.keyboard.press(nextControl);
    await expect(details.getByRole('button', { name: 'Close dialog' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(details.getByRole('button', { name: 'Done' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(openDetails).toBeFocused();

    await page.goto(`${address}/#/components/confirm-dialog`);
    const deleteProof = page.getByRole('button', { name: 'Delete proof' });
    await deleteProof.click();
    const confirm = page.getByRole('dialog', { name: 'Delete proof?' });
    await page.mouse.click(4, 4);
    await expect(confirm).toHaveCount(0);
    await expect(deleteProof).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Proof still on desk');

    await page.getByRole('switch', { name: 'Require verification text' }).check();
    await deleteProof.click();
    const verification = confirm.getByRole('textbox', { name: /Type DELETE to confirm/ });
    await verification.fill('delete');
    await verification.press('Enter');
    await expect(verification).toBeFocused();
    expect(await verification.evaluate(field => field.validity.customError)).toBe(true);
    await page.mouse.click(4, 4);
    await expect(verification).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(verification).toHaveValue('delete');
    await verification.fill('DELETE');
    await verification.press('Enter');
    await expect(deleteProof).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Deleted 1 proof');
    await deleteProof.click();
    await expect(verification).toHaveValue('');
    await confirm.getByRole('button', { name: 'Cancel' }).click();

    await page.goto(`${address}/#/components/prompt-dialog`);
    await page.getByLabel('Field type').selectOption('email');
    const openPrompt = page.getByRole('button', { name: 'Open prompt' });
    await openPrompt.click();
    const prompt = page.getByRole('dialog', { name: 'Edit reviewer email' });
    const email = prompt.getByRole('textbox', { name: 'Reviewer email' });
    await email.fill('reviewer');
    await email.press('Enter');
    await expect(email).toBeFocused();
    expect(await email.evaluate(field => field.validity.typeMismatch)).toBe(true);
    await email.fill('reviewer@example.org');
    await email.press('Enter');
    await expect(openPrompt).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Saved: reviewer@example.org');
  }
  await page.emulateMedia({ reducedMotion: null });
}
