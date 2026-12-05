import { expect } from '@playwright/test';

export async function checkAgent(browser, address) {
  const page = await browser.newPage();
  try {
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
    await page.goto(address);
    const search = page.getByRole('searchbox');
    await expect(search).toBeVisible();
    const snapshot = await page.evaluate(() => window.callTool('snapshot', {}));
    expect(snapshot).toEqual(expect.arrayContaining([expect.objectContaining({ component: 'input', label: 'Search components' })]));
    const act = (action, args = []) => page.evaluate(({ action, args }) => window.callTool('act', {
      steps: [{ ref: 'Search components', action, args }],
    }), { action, args });
    expect((await act('setValue', ['specimen frame'])).ok).toBe(true);
    await expect(page.locator('.entry-card a')).toHaveText('Specimen Frame');
    await expect(search).toHaveValue('specimen frame');
    expect((await act('clear')).ok).toBe(true);
    await expect(search).toHaveValue('');
    await page.getByRole('link', { name: 'Button', exact: true }).click();
    expect((await act('setValue', ['hidden'])).ok).toBe(false);
  } finally { await page.close(); }
}
