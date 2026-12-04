import { expect } from '@playwright/test';

export async function checkThread(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/components/thread-view`);
    const log = page.getByRole('log', { name: 'Messages' });
    const message = page.getByRole('textbox', { name: 'Message', exact: true });
    const status = page.getByRole('region', { name: 'Cover proof thread', exact: true }).getByRole('status');
    const state = page.getByLabel('Thread state', { exact: true });
    await expect(log.locator('[data-grouped=true]')).toHaveCount(1);
    await page.getByRole('slider', { name: 'Group within (minutes)' }).press('Home');
    await expect(log.locator('[data-grouped=true]')).toHaveCount(0);
    await page.getByLabel('Message style', { exact: true }).selectOption('tiles');
    await expect(log).toHaveAttribute('data-variant', 'tiles');
    await state.selectOption('loading');
    await expect(log).toHaveAttribute('aria-busy', 'true');
    await state.selectOption('empty');
    await expect(log).toHaveText('No messages yet.');
    await state.selectOption('send failure');
    await message.fill('Check the plate');
    await message.press('Shift+Enter');
    await expect(message).toHaveValue('Check the plate\n');
    await message.press('Enter');
    await expect(status).toHaveText('Could not send. Try again.');
    await expect(message).toHaveValue('Check the plate\n');
    await state.selectOption('conversation');
    await message.press('Enter');
    await expect(status).toHaveText('Message sent.');
    await expect(message).toBeFocused();
    await expect(message).toHaveValue('');
    await expect(log).toContainText('Check the plate');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(log).not.toContainText('Check the plate');
    await expect(log).toHaveAttribute('data-variant', 'bubbles');
    const actions = log.getByRole('button', { name: /Actions for Marina/ }).first();
    await actions.click();
    await page.getByRole('menuitem', { name: 'Mark as reviewed' }).click();
    await actions.click();
    await expect(page.getByRole('menuitem', { name: 'Unmark as reviewed' })).toBeVisible();
    await page.keyboard.press('Escape');

    await page.goto(`${address}/#/screens/studio-chat`);
    await message.fill('Cover proof reviewed');
    await page.getByRole('button', { name: 'Send', exact: true }).click();
    await expect(log).toContainText('Cover proof reviewed');
    const channels = page.getByRole('navigation', { name: 'Studio channels' });
    await channels.getByRole('button', { name: 'Press room' }).click();
    await expect(log).toContainText('The first set of sheets has dried.');
    await expect(log).not.toContainText('Cover proof reviewed');
    await channels.getByRole('button', { name: 'Cover proof' }).click();
    await expect(log).toContainText('Cover proof reviewed');
    await page.getByRole('switch', { name: 'Read-only' }).check();
    await expect(message).toHaveCount(0);
    await page.getByRole('tab', { name: 'Example code' }).click();
    await expect(page.getByRole('region', { name: 'Example source' })).toContainText('<ThreadView');
    await page.getByRole('tab', { name: 'Documentation' }).click();
    await expect(page.getByRole('tabpanel')).toContainText('Switching channels keeps sent messages');
  }
}
