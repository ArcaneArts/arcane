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
    await expect(details).not.toHaveAttribute('data-content-above');
    await expect(details).toHaveAttribute('data-content-below');
    await expect(details.locator('.arc-dialog-header > .arc-edge-blur')).toHaveCSS('opacity', '0');
    await expect(details.locator('.arc-dialog-footer > .arc-edge-blur')).toHaveCSS('opacity', '1');
    await details.evaluate(element => { element.scrollTop = 220; });
    await expect(details).toHaveAttribute('data-content-above');
    await expect(details.locator('.arc-dialog-header > .arc-edge-blur')).toHaveCSS('opacity', '1');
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

export async function checkDateTimeDialog(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await page.goto(`${address}/#/components/date-time-dialog`);
    const trigger = page.getByRole('button', { name: 'Set proof schedule' });
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    const picker = page.getByRole('dialog', { name: 'Schedule proofing' });
    const apply = picker.getByRole('button', { name: 'Apply' });

    await trigger.click();
    await picker.getByLabel('Date', { exact: true }).fill('2027-02-20');
    await apply.click();
    await expect(page.getByRole('status')).toHaveText('2027-02-20');

    await page.getByLabel('Selection', { exact: true }).selectOption('multiple');
    await trigger.click();
    const add = picker.getByLabel('Add a date');
    for (const date of ['2027-02-24', '2027-02-22', '2027-02-24']) {
      await add.fill(date);
      await picker.getByRole('button', { name: 'Add date', exact: true }).click();
    }
    await expect(picker.getByRole('status')).toHaveText('2027-02-24 is already selected.');
    const selected = picker.getByRole('list', { name: 'Selected dates' }).getByRole('listitem');
    await expect(selected).toHaveCount(2);
    await expect(selected.first()).toContainText('2027-02-22');
    await picker.getByRole('button', { name: 'Remove 2027-02-24' }).click();
    await apply.click();
    await expect(page.getByRole('status')).toHaveText('2027-02-22');

    await page.getByLabel('Selection', { exact: true }).selectOption('range');
    await trigger.click();
    await picker.getByLabel('Start date').fill('2027-03-20');
    const end = picker.getByLabel('End date');
    await end.fill('2027-03-19');
    await apply.click();
    await expect(picker).toBeVisible();
    expect(await end.evaluate(field => field.validity.rangeUnderflow)).toBe(true);
    await end.fill('2027-03-22');
    await apply.click();
    await expect(page.getByRole('status')).toHaveText('2027-03-20 to 2027-03-22');

    await page.getByLabel('Selection', { exact: true }).selectOption('time');
    await page.getByRole('switch', { name: 'Include seconds' }).check();
    await trigger.click();
    await picker.getByLabel('Time', { exact: true }).fill('15:09:23');
    await apply.click();
    await expect(trigger).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('15:09:23');
  }
}

export async function checkSelectionDialogs(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await page.goto(`${address}/#/components/command-menu`);
    const opener = page.getByRole('button', { name: 'Find a command' });
    await opener.click();
    const command = page.getByRole('dialog', { name: 'Proof commands' });
    const search = command.getByRole('combobox');
    await expect(search).toBeFocused();
    await search.fill('release');
    await expect(command.getByRole('option')).toHaveCount(1);
    await expect(command.getByRole('option', { name: 'Publish proof' })).toBeDisabled();
    await search.press('Enter');
    await expect(command).toBeVisible();
    await search.fill('invalid command');
    await expect(command.getByRole('status')).toHaveText('No matching commands.');
    await search.fill('proof');
    await search.press('ArrowDown');
    await expect(command.getByRole('option', { selected: true })).toHaveText('Archive proof');
    await search.press('Enter');
    await expect(opener).toBeFocused();
    await expect(page.getByRole('status')).toHaveText('Ran archive');

    await page.goto(`${address}/#/components/master-detail-dialog`);
    await page.getByRole('button', { name: 'Open edition parts' }).click();
    const detail = page.getByRole('dialog', { name: 'Edition parts' });
    const list = detail.getByRole('navigation', { name: 'Details list' });
    const cover = list.getByRole('button', { name: 'Cover 1 sheet' });
    await cover.press('Enter');
    const toggle = detail.getByRole('switch', { name: 'Include cover proof' });
    await toggle.uncheck();
    if (width === 390) {
      await expect(list).toBeHidden();
      await detail.getByRole('button', { name: 'Back to list' }).click();
      await expect(cover).toBeFocused();
      await expect(toggle).toBeHidden();
    } else {
      await expect(list).toBeVisible();
      await list.getByRole('button', { name: 'Interior 12 pages' }).click();
    }
    await cover.click();
    await expect(toggle).not.toBeChecked();
    await detail.getByRole('button', { name: 'Close dialog' }).click();
  }
}
