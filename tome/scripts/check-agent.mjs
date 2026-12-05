import { expect } from '@playwright/test';

/** Installs a test WebMCP host. It proves registration and the bridge's permissions, not a real model's choices. */
async function withTestHost(page) {
  await page.addInitScript(() => {
    const tools = new Map();
    Object.defineProperty(document, 'modelContext', { value: {
      async registerTool(tool, { signal }) {
        tools.set(tool.name, tool);
        signal.addEventListener('abort', () => tools.delete(tool.name));
      },
    } });
    window.callTool = (name, args) => tools.get(name).execute(args);
  });
  const call = (name, args) => page.evaluate(({ name, args }) => window.callTool(name, args), { name, args });
  return {
    snapshot: () => call('snapshot', {}),
    act: (ref, action, args = []) => call('act', { steps: [{ ref, action, args }] }),
  };
}

export async function checkAgent(browser, address) {
  const page = await browser.newPage();
  try {
    const agent = await withTestHost(page);
    await page.goto(address);
    const search = page.getByRole('banner').getByRole('searchbox');
    await expect(search).toBeVisible();
    expect(await agent.snapshot()).toEqual(expect.arrayContaining([expect.objectContaining({ component: 'input', label: 'Search components' })]));
    expect((await agent.act('Search components', 'setValue', ['specimen frame'])).ok).toBe(true);
    await expect(page.locator('.entry-card a')).toHaveText('Specimen Frame');
    await expect(search).toHaveValue('specimen frame');
    expect((await agent.act('Search components', 'clear')).ok).toBe(true);
    await expect(search).toHaveValue('');

    // Thumbnails render real examples, but they are hidden from the agent.
    const labels = (await agent.snapshot()).map(component => component.label);
    expect(labels).not.toContain('Delivery speed');
    expect(labels).not.toContain('Search people');

    // In a playground, the agent may change the example's reversible state and nothing else.
    await page.getByRole('link', { name: 'Selector', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Selector' });
    const status = dialog.getByRole('status');
    const speed = dialog.getByRole('radiogroup', { name: 'Delivery speed' });
    const control = (await agent.snapshot()).find(component => component.label === 'Delivery speed');
    expect(control).toEqual(expect.objectContaining({ component: 'segmented-control', value: 'standard' }));
    expect(control.actions).toContain('setValue');
    expect((await agent.act('Search components', 'setValue', ['hidden'])).ok).toBe(false);

    const changed = await agent.act('Delivery speed', 'setValue', ['Express']);
    expect(changed.ok).toBe(true);
    await expect(status).toHaveText('Express: 1–2 business days · $12');
    await expect(speed.getByRole('radio', { name: 'Express' })).toBeChecked();
    // A person's click goes through the same callback and state.
    await speed.getByRole('radio', { name: 'Standard' }).click();
    await expect(status).toHaveText('Standard: 3–5 business days · Free');

    const unavailable = await agent.act('Delivery speed', 'setValue', ['Overnight']);
    expect(unavailable.ok).toBe(false);
    await expect(status).toHaveText('Standard: 3–5 business days · Free');

    // Hidden views are out of scope: the Code tab hides the preview.
    await dialog.getByRole('tab', { name: 'Example code' }).click();
    expect((await agent.act('Delivery speed', 'setValue', ['Express'])).ok).toBe(false);
    await dialog.getByRole('tab', { name: 'Preview' }).click();
    await expect(status).toHaveText('Standard: 3–5 business days · Free');

    // Reset restores the defaults whichever input changed the state.
    expect((await agent.act('Delivery speed', 'setValue', ['Express'])).ok).toBe(true);
    await dialog.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(status).toHaveText('Standard: 3–5 business days · Free');

    // Search fields inside an example are reachable; presses stay with the person.
    await page.goto(`${address}/#/components/search-field`);
    expect((await agent.act('Search people', 'setValue', ['editor'])).ok).toBe(true);
    await expect(page.getByRole('dialog').getByRole('list', { name: 'People' }).getByRole('listitem')).toHaveCount(1);
    const press = await agent.act('Clear Search people', 'press');
    expect(press.ok).toBe(false);
    await expect(page.getByRole('dialog').getByRole('searchbox', { name: 'Search people' })).toHaveValue('editor');

    // The Inbox screen: the same two SDK controls drive the list; rows, menus and dialogs stay with the person.
    await page.goto(`${address}/#/screens/inbox`);
    const inbox = page.getByRole('region', { name: 'Inbox preview' });
    const rows = inbox.getByRole('list', { name: 'Inbox messages' });
    await expect(rows.getByRole('listitem')).toHaveCount(4);
    expect((await agent.act('Show', 'setValue', ['Unread'])).ok).toBe(true);
    await expect(rows.getByRole('listitem')).toHaveCount(2);
    await expect(inbox.getByRole('radio', { name: 'Unread' })).toBeChecked();
    await inbox.getByRole('radio', { name: 'All' }).click();
    await expect(rows.getByRole('listitem')).toHaveCount(4);
    expect((await agent.act('Search mail', 'setValue', ['invoice'])).ok).toBe(true);
    await expect(rows.getByRole('listitem')).toHaveCount(1);
    expect((await agent.act('Search mail', 'clear')).ok).toBe(true);
    await expect(rows.getByRole('listitem')).toHaveCount(4);
    expect((await agent.act('Actions for Thursday proofs', 'press', ['Archive'])).ok).toBe(false);
    expect((await agent.act('Mail folders', 'press', ['Trash'])).ok).toBe(false);
    await expect(rows.getByRole('listitem')).toHaveCount(4);
    await rows.getByRole('button', { name: /^Mara Lin/ }).click();
    await expect(page.getByRole('dialog', { name: 'Thursday proofs' })).toBeVisible();
    expect((await agent.act('Show', 'setValue', ['Unread'])).ok).toBe(false);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Thursday proofs' })).toHaveCount(0);
    await expect(inbox.getByRole('radio', { name: 'All' })).toBeChecked();
    await expect(rows.getByRole('listitem')).toHaveCount(4);
  } finally { await page.close(); }

  // Without the test host, the same controls work through ordinary input.
  const plain = await browser.newPage();
  try {
    await plain.goto(`${address}/#/components/selector`);
    await plain.getByRole('radio', { name: 'Express' }).click();
    await expect(plain.getByRole('dialog').getByRole('status')).toHaveText('Express: 1–2 business days · $12');
  } finally { await plain.close(); }
}
