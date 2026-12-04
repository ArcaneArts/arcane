import { expect } from '@playwright/test';

export async function checkMenus(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await page.goto(`${address}/#/components/action-menu`);
    const button = page.getByRole('button', { name: 'Proof actions' });
    const menu = page.getByRole('menu', { name: 'Proof actions' });
    const target = page.getByRole('region', { name: 'Action Menu preview' }).getByText('Cover proof', { exact: true });
    await button.press('ArrowDown');
    await expect(menu.getByRole('menuitem', { name: 'Pin proof' })).toBeFocused();
    await expect(menu.getByRole('menuitem', { name: 'Publish proof' })).toBeDisabled();
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await button.press('Control+p');
    await expect(page.getByRole('status')).toHaveText('Proof pinned');
    await target.click({ button: 'right' });
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(target.locator('..')).toBeFocused();
    await target.locator('..').press('Shift+F10');
    await menu.getByRole('menuitem', { name: 'Delete draft' }).click();
    const confirm = page.getByRole('dialog', { name: 'Delete draft?' });
    await confirm.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('status')).toHaveText('Proof pinned');
    await button.click();
    await menu.getByRole('menuitem', { name: 'Delete draft' }).click();
    await confirm.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(page.getByRole('status')).toHaveText('Draft deleted');

    await page.goto(`${address}/#/components/toast-stack`);
    const save = page.getByRole('button', { name: 'Save a proof' });
    await save.click();
    await save.click();
    const stack = page.locator('.arc-toast-stack');
    await expect(stack.getByRole('listitem')).toHaveCount(2);
    await stack.getByRole('button', { name: 'Dismiss Proof 1 saved' }).click();
    await expect(stack.getByRole('listitem')).toHaveCount(1);
    await expect(stack).toContainText('Proof 2 saved');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(stack.getByRole('listitem')).toHaveCount(0);
    await page.getByRole('switch', { name: 'Keep until dismissed' }).uncheck();
    await page.getByRole('slider', { name: 'Duration (ms)' }).press('Home');
    await save.click();
    await expect(stack.getByRole('listitem')).toHaveCount(1);
    await page.mouse.move(2, 2);
    await expect(stack.getByRole('listitem')).toHaveCount(0);
  }
}

export async function checkTouchMenu(page, address, touch) {
  await page.goto(`${address}/#/components/action-menu`);
  const contextTarget = page.getByRole('region', { name: 'Action Menu preview' }).locator('.arc-menu-target');
  await contextTarget.scrollIntoViewIfNeeded();
  const target = await contextTarget.boundingBox();
  expect(target).not.toBeNull();
  const point = { x: Math.round(target.x + target.width / 2), y: Math.round(target.y + target.height / 2) };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  const menu = page.getByRole('menu', { name: 'Proof actions' });
  await expect(menu).toBeVisible();
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await menu.getByRole('menuitem', { name: 'Pin proof' }).tap();
  await expect(page.getByRole('status')).toHaveText('Proof pinned');
}
