import { expect } from '@playwright/test';
import { sampleRows } from './check-edge-blur.mjs';

function inbox(page) {
  const preview = page.getByRole('region', { name: 'Inbox preview' });
  const nav = preview.getByRole('navigation', { name: 'Mail folders' });
  return {
    preview, nav,
    list: name => preview.getByRole('list', { name: `${name} messages` }),
    show: preview.getByRole('radiogroup', { name: 'Show' }),
    search: preview.getByRole('searchbox', { name: 'Search mail' }),
    status: preview.getByRole('status'),
    summary: preview.locator('.inbox-summary'),
    folder: name => nav.getByRole('button', { name: new RegExp(`^${name}`) }),
  };
}

export async function checkInbox(page, address, { verifyPixels }) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 760 });
    await page.goto(`${address}/#/screens/inbox`);
    const view = inbox(page);
    const rows = view.list('Inbox');
    await expect(view.folder('Inbox')).toHaveAccessibleName('Inbox, 2');
    await expect(view.folder('Inbox')).toHaveAttribute('aria-current', 'page');
    await expect(view.nav).toHaveAttribute('data-placement', width > 640 ? 'sidebar' : 'tabs');
    await expect(rows.getByRole('listitem')).toHaveCount(4);

    // The SDK segmented control filters the same list a person sees.
    await view.show.getByRole('radio', { name: 'Unread' }).click();
    await expect(rows.getByRole('listitem')).toHaveCount(2);
    await expect(view.summary).toHaveText('4 messages · 2 shown');
    await view.folder('Archive').click();
    await expect(view.preview.getByText('No unread messages in Archive')).toBeVisible();
    await view.preview.getByRole('button', { name: 'Show all' }).click();
    await expect(view.show.getByRole('radio', { name: 'All' })).toBeChecked();
    await expect(view.list('Archive').getByRole('listitem')).toHaveCount(2);

    // Search narrows the current folder and offers a way out when nothing matches.
    await view.search.fill('zebra');
    await expect(view.preview.getByText('No messages match “zebra”')).toBeVisible();
    await view.preview.getByRole('button', { name: 'Clear search', exact: true }).click();
    await expect(view.search).toHaveValue('');
    await view.folder('Inbox').click();
    await view.search.fill('proofs');
    await expect(rows.getByRole('listitem')).toHaveCount(1);
    await view.search.press('Escape');
    await expect(view.search).toHaveValue('');
    await expect(rows.getByRole('listitem')).toHaveCount(4);

    // Opening a message marks it read; Escape closes and returns focus to its row.
    const proofs = rows.getByRole('button', { name: /^Mara Lin/ });
    await proofs.press('Enter');
    const message = page.getByRole('dialog', { name: 'Thursday proofs' });
    await expect(message).toBeVisible();
    await expect(message.getByRole('heading', { name: 'Thursday proofs' })).toBeFocused();
    await expect(message).toContainText('The cover crop looks right.');
    // A short message doesn't scroll, so neither bar blurs its text.
    await expect(message).not.toHaveAttribute('data-content-above');
    await expect(message).not.toHaveAttribute('data-content-below');
    await expect(message.locator('.arc-dialog-footer > .arc-edge-blur')).toHaveCSS('opacity', '0');
    await page.keyboard.press('Escape');
    await expect(message).toHaveCount(0);
    await expect(proofs).toBeFocused();
    await expect(view.folder('Inbox')).toHaveAccessibleName('Inbox, 1');

    // Row menu, context menu and keyboard shortcut share one action list.
    const booking = rows.getByRole('button', { name: /^Theo Park/ });
    const bookingMenu = page.getByRole('menu', { name: 'Actions for Studio booking' });
    await rows.getByRole('button', { name: 'Actions for Studio booking' }).click();
    const fromButton = await bookingMenu.getByRole('menuitem').allTextContents();
    await page.keyboard.press('Escape');
    await booking.click({ button: 'right' });
    expect(await bookingMenu.getByRole('menuitem').allTextContents()).toEqual(fromButton);
    await bookingMenu.getByRole('menuitem', { name: 'Archive' }).click();
    await expect(view.status).toHaveText('Studio booking archived');
    await expect(rows.getByRole('listitem')).toHaveCount(3);
    await rows.getByRole('button', { name: /^Ada Okafor/ }).press('Control+e');
    await expect(view.status).toHaveText('Copy edits for chapter 3 archived');

    // Acting from the open message closes it; focus moves to the summary because the row is gone.
    await rows.getByRole('button', { name: /^Northside Print/ }).press('Enter');
    const invoice = page.getByRole('dialog', { name: 'Invoice 2041' });
    await invoice.getByRole('button', { name: 'Move to Trash' }).click();
    await expect(invoice).toHaveCount(0);
    await expect(view.summary).toBeFocused();
    await expect(view.status).toHaveText('Invoice 2041 moved to Trash');

    // Only the confirm button deletes forever.
    await view.folder('Trash').click();
    const trash = view.list('Trash');
    await expect(trash.getByRole('listitem')).toHaveCount(2);
    const confirm = page.getByRole('dialog', { name: 'Delete this message forever?' });
    const askToDelete = async () => {
      await trash.getByRole('button', { name: 'Actions for Winter sale ends Sunday' }).click();
      await page.getByRole('menu', { name: 'Actions for Winter sale ends Sunday' }).getByRole('menuitem', { name: 'Delete forever' }).click();
      await expect(confirm).toBeVisible();
    };
    await askToDelete();
    await page.keyboard.press('Escape');
    await expect(confirm).toHaveCount(0);
    await askToDelete();
    await page.mouse.click(4, 4);
    await expect(confirm).toHaveCount(0);
    await expect(trash.getByRole('listitem')).toHaveCount(2);
    await askToDelete();
    await confirm.getByRole('button', { name: 'Delete forever' }).click();
    await expect(trash.getByRole('listitem')).toHaveCount(1);
    await expect(view.status).toHaveText('Winter sale ends Sunday deleted forever');
    await trash.getByRole('button', { name: 'Actions for Invoice 2041' }).click();
    await page.getByRole('menu', { name: 'Actions for Invoice 2041' }).getByRole('menuitem', { name: 'Delete forever' }).click();
    await confirm.getByRole('button', { name: 'Delete forever' }).click();
    await expect(view.preview.getByText('Trash is empty')).toBeVisible();

    // Reset restores the sample mail, folder and filters.
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(view.folder('Inbox')).toHaveAttribute('aria-current', 'page');
    await expect(rows.getByRole('listitem')).toHaveCount(4);
    await expect(view.status).toHaveText('');
    await page.getByRole('switch', { name: 'Start with an empty inbox' }).check();
    await expect(view.preview.getByText('Inbox zero')).toBeVisible();
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(rows.getByRole('listitem')).toHaveCount(4);
  }

  // One selection survives the width change between sidebar and tabs.
  await page.setViewportSize({ width: 1240, height: 760 });
  await page.goto(`${address}/#/screens/inbox`);
  const view = inbox(page);
  await view.folder('Starred').click();
  await page.setViewportSize({ width: 390, height: 760 });
  await expect(view.nav).toHaveAttribute('data-placement', 'tabs');
  await expect(view.folder('Starred')).toHaveAttribute('aria-current', 'page');
  await expect(view.list('Starred').getByRole('listitem')).toHaveCount(2);
  await page.getByLabel('Phone navigation', { exact: true }).selectOption('drawer');
  await page.getByRole('button', { name: 'Open mail folders' }).click();
  const drawer = page.getByRole('dialog', { name: 'Mail folders' });
  await drawer.getByRole('button', { name: /^Archive/ }).click();
  await expect(drawer).toHaveCount(0);
  await expect(view.list('Archive').getByRole('listitem')).toHaveCount(2);

  if (verifyPixels) await checkTabBarBlur(page, address);

  await page.goto(`${address}/#/screens/inbox`);
  await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
  await page.getByRole('tab', { name: 'Example code' }).click();
  await expect(page.getByRole('region', { name: 'Example source' })).toContainText('function actionsFor(message: Message)');
  await page.getByRole('tab', { name: 'Documentation' }).click();
  await expect(page.getByRole('tabpanel')).toContainText('One action list.');
}

/** Scrolls textured content under the phone tab bar and checks the rendered pixels are blurred, not just tinted. */
async function checkTabBarBlur(page, address) {
  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 390, height: 760 });
    await page.goto(`${address}/#/screens/inbox`);
    await page.getByRole('dialog').evaluate(dialog => Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)));
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    const fixture = await page.addStyleTag({ content: `
      .inbox-screen .arc-screen-body {
        min-height: 60rem;
        background: linear-gradient(90deg, #eee 50%, #111 50%) 0 0 / 144px 100% no-repeat,
          repeating-linear-gradient(90deg, #eee 0 2px, #111 2px 4px) 170px 0;
      }
      .inbox-content { visibility: hidden; }
    ` });
    const pane = page.locator('.inbox-screen .arc-screen-pane');
    await pane.evaluate(element => { element.scrollTop = element.scrollHeight / 3; });
    const bar = page.locator('.inbox-screen .arc-screen-bar[data-edge=bottom]');
    await expect(bar.locator('.arc-edge-blur-band').last()).toHaveCSS('backdrop-filter', 'blur(16px)');
    const box = await bar.boundingBox();
    const x = Math.ceil(box.x);
    const middle = Math.floor(box.y + box.height / 2);
    const [detail, backdrop, feather, outside] = await sampleRows(page, [
      { y: middle, left: x + 215, right: x + 280 },
      { y: middle, left: x + 38, right: x + 107 },
      { y: Math.floor(box.y - 12), left: x + 215, right: x + 280 },
      { y: Math.floor(box.y - 48), left: x + 215, right: x + 280 },
    ]);
    expect(backdrop).toBeGreaterThan(35);
    expect(detail).toBeLessThan(backdrop / 3);
    expect(feather).toBeLessThan(outside - 25);
    expect(outside).toBeGreaterThan(150);
    await fixture.evaluate(node => node.remove());
  }
  await page.emulateMedia({ colorScheme: 'light' });
}

export async function checkTouchInbox(page, address, touch) {
  await page.goto(`${address}/#/screens/inbox`);
  const view = inbox(page);
  const row = view.list('Inbox').getByRole('button', { name: /^Mara Lin/ });
  await row.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  const point = { x: Math.round(box.x + 40), y: Math.round(box.y + box.height / 2) };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  const menu = page.getByRole('menu', { name: 'Actions for Thursday proofs' });
  await expect(menu).toBeVisible();
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.getByRole('dialog', { name: 'Thursday proofs' })).toHaveCount(0);
  await menu.getByRole('menuitem', { name: 'Move to Trash' }).tap();
  await expect(view.status).toHaveText('Thursday proofs moved to Trash');

  // A downward swipe on the confirmation cancels without deleting.
  await page.locator('.inbox-screen').evaluate(screen => screen.scrollIntoView({ block: 'end' }));
  await view.folder('Trash').tap();
  await view.list('Trash').getByRole('button', { name: 'Actions for Thursday proofs' }).tap();
  await page.getByRole('menu', { name: 'Actions for Thursday proofs' }).getByRole('menuitem', { name: 'Delete forever' }).tap();
  const confirm = page.getByRole('dialog', { name: 'Delete this message forever?' });
  const handle = await confirm.locator('.arc-dialog-handle').boundingBox();
  const start = { x: Math.round(handle.x + handle.width / 2), y: Math.round(handle.y + handle.height / 2) };
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
  await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: start.x + 2, y: start.y + 110 }] });
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(confirm).toHaveCount(0);
  await expect(view.list('Trash').getByRole('listitem')).toHaveCount(2);
}
