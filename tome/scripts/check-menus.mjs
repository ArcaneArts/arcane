import { expect } from '@playwright/test';

export async function checkMenus(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 680 });
    await page.goto(`${address}/#/components/action-menu`);
    const button = page.getByRole('button', { name: 'Message actions' });
    const menu = page.getByRole('menu', { name: 'Message actions' });
    const status = page.getByRole('dialog').getByRole('status');
    const target = page.getByRole('region', { name: 'Menu preview' }).locator('.arc-menu-target');
    await button.press('ArrowDown');
    await expect(menu.getByRole('menuitem', { name: 'Reply' })).toBeFocused();
    await expect(menu.getByRole('menuitem', { name: 'Snooze' })).toHaveAttribute('aria-disabled', 'true');
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await button.press('Control+e');
    await expect(status).toHaveText('Archived');
    await target.click({ button: 'right' });
    await expect(menu).toBeVisible();
    expect(await menu.getByRole('menuitem').allTextContents()).toEqual(['Reply', 'Mark as read', 'Star', 'Snooze', 'Archive⌘ / Ctrl E', 'Delete']);
    await menu.getByRole('menuitem', { name: 'Mark as read' }).click();
    await expect(status).toHaveText('Marked as read');
    await expect(target).toBeFocused();
    await target.press('Shift+F10');
    await expect(menu.getByRole('menuitem', { name: 'Mark as unread' })).toBeVisible();
    await menu.getByRole('menuitem', { name: 'Delete' }).click();
    const confirm = page.getByRole('dialog', { name: 'Delete this message?' });
    await confirm.getByRole('button', { name: 'Cancel' }).click();
    await expect(status).toHaveText('Marked as read');
    await button.click();
    await menu.getByRole('menuitem', { name: 'Delete' }).click();
    await page.keyboard.press('Escape');
    await expect(confirm).toHaveCount(0);
    await expect(status).toHaveText('Marked as read');
    await button.click();
    await menu.getByRole('menuitem', { name: 'Delete' }).click();
    await confirm.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(status).toHaveText('Deleted');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(status).toHaveText('In your inbox');

    await page.goto(`${address}/#/components/menu-target`);
    const rows = page.getByRole('list', { name: 'Messages' });
    const row = rows.getByRole('button', { name: /^Mara Lin/ });
    const rowMenu = page.getByRole('menu', { name: 'Actions for Thursday proofs' });
    const rowStatus = page.getByRole('dialog').getByRole('status');
    await row.press('Shift+F10');
    await expect(rowMenu.getByRole('menuitem', { name: 'Mark as read' })).toBeVisible();
    const contextItems = await rowMenu.getByRole('menuitem').allTextContents();
    await page.keyboard.press('Escape');
    await expect(row).toBeFocused();
    await expect(rowStatus).toHaveText('Right-click or hold a row');
    await rows.getByRole('button', { name: 'Actions for Thursday proofs' }).click();
    expect(await rowMenu.getByRole('menuitem').allTextContents()).toEqual(contextItems);
    await page.keyboard.press('Escape');
    await rows.getByRole('button', { name: /^Theo Park/ }).click({ button: 'right' });
    await page.getByRole('menu', { name: 'Actions for Studio booking' }).getByRole('menuitem', { name: 'Mark as read' }).click();
    await expect(rowStatus).toHaveText('Studio booking marked as read');
    await row.click({ button: 'right' });
    await rowMenu.getByRole('menuitem', { name: 'Delete' }).click();
    const deleteDialog = page.getByRole('dialog', { name: 'Delete this message?' });
    await page.mouse.click(4, 4);
    await expect(deleteDialog).toHaveCount(0);
    await expect(rows.getByRole('listitem')).toHaveCount(3);
    await row.click({ button: 'right' });
    await rowMenu.getByRole('menuitem', { name: 'Delete' }).click();
    await deleteDialog.getByRole('button', { name: 'Delete', exact: true }).click();
    await expect(rows.getByRole('listitem')).toHaveCount(2);
    await expect(rowStatus).toHaveText('Thursday proofs deleted');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(rows.getByRole('listitem')).toHaveCount(3);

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

async function hold(touch, locator) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  const point = { x: Math.round(box.x + Math.min(box.width / 2, 60)), y: Math.round(box.y + box.height / 2) };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  return () => touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

export async function checkTouchMenu(page, address, touch) {
  await page.goto(`${address}/#/components/action-menu`);
  const release = await hold(touch, page.getByRole('region', { name: 'Menu preview' }).locator('.arc-menu-target'));
  const menu = page.getByRole('menu', { name: 'Message actions' });
  await expect(menu).toBeVisible();
  await expect(page.locator('.arc-menu-wash')).toHaveCSS('background-color', /^rgba\(255, 255, 255, 0\.1\d*\)$/);
  expect(await menu.getByRole('menuitem', { name: 'Reply' }).evaluate(item => item.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  await release();
  await menu.getByRole('menuitem', { name: 'Star', exact: true }).tap();
  await expect(page.getByRole('dialog').getByRole('status')).toHaveText('Starred');
}

export async function checkTouchRowMenu(page, address, touch) {
  await page.goto(`${address}/#/components/menu-target`);
  const status = page.locator('.playground-dialog output');
  const release = await hold(touch, page.getByRole('list', { name: 'Messages' }).getByRole('button', { name: /^Mara Lin/ }));
  const menu = page.getByRole('menu', { name: 'Actions for Thursday proofs' });
  await expect(menu).toBeVisible();
  await release();
  await expect(menu).toBeVisible();
  await expect(status).toHaveText('Right-click or hold a row');
  await menu.getByRole('menuitem', { name: 'Archive' }).tap();
  await expect(status).toHaveText('Thursday proofs archived');
}
