import { execFileSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { preview } from 'vite';

async function checkQueue(browser, address, phone) {
  const page = await browser.newPage({
    viewport: { width: phone ? 390 : 1280, height: 800 },
    hasTouch: phone, colorScheme: phone ? 'dark' : 'light', reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const button = name => page.getByRole('button', { name, exact: true });
  const activate = target => phone ? target.tap() : target.press('Enter');
  try {
    await page.goto(address);
    await expect(page.getByRole('heading', { name: 'Proof desk' })).toBeVisible();
    await expect(button(phone ? 'Open projects' : 'Collapse sidebar')).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('color', phone ? 'rgb(244, 244, 245)' : 'rgb(24, 24, 27)');
    await activate(button('Filters'));
    const assignee = page.getByRole('combobox', { name: 'Assignee' });
    await assignee.fill('Mira');
    if (phone) await page.getByRole('option', { name: 'Mira Chen' }).tap();
    else { await assignee.press('ArrowDown'); await assignee.press('Enter'); }
    await expect(assignee).toHaveValue('Mira Chen');
    if (phone) await button('Close dialog').tap(); else await assignee.press('Escape');
    const rows = page.getByRole('list', { name: 'Proofs' }).getByRole('listitem');
    await expect(rows).toHaveCount(2);
    await activate(button('Find a proof'));
    const search = page.getByRole('searchbox', { name: 'Find a proof' });
    await search.fill('Island');
    await expect(page.getByText('No matching proofs')).toBeVisible();
    await search.fill('Estuary');
    await expect(rows).toHaveCount(1);
    const estuary = page.getByRole('button', { name: /^Estuary foldout/ });
    await activate(estuary);
    await page.getByLabel('Revised proof', { exact: true }).setInputFiles({
      name: 'press-revision.pdf', mimeType: 'application/pdf', buffer: Buffer.from('local revision'),
    });
    const filename = page.getByText('press-revision.pdf', { exact: true });
    await expect(filename).toBeVisible();
    await activate(button('Field atlas'));
    await expect(estuary).toBeFocused();
    await expect(search).toHaveValue('Estuary');
    await expect(rows).toHaveCount(1);
    await activate(estuary);
    await expect(filename).toBeVisible();
    await activate(button('Close dialog'));
    await search.fill('');
    await expect(rows).toHaveCount(2);
    await activate(page.getByRole('button', { name: /^Contour key/ }));
    await expect(page.getByLabel('Revised proof', { exact: true })).toBeVisible();
    await expect(filename).toHaveCount(0);
    expect(errors).toEqual([]);
  } finally { await page.close(); }
}

const temporary = await mkdtemp(join(tmpdir(), 'arcane-consumer-'));
const app = join(temporary, 'review-queue');
try {
  const setup = fileURLToPath(new URL('../../scripts/create-review-queue.sh', import.meta.url));
  execFileSync('sh', [setup, app], { cwd: temporary, stdio: 'inherit' });
  execFileSync('pnpm', ['build'], { cwd: app, stdio: 'inherit' });
  const server = await preview({ configFile: false, root: app, preview: { port: 0, host: '127.0.0.1', open: false } });
  try {
    const browser = await chromium.launch();
    try {
      const address = 'http://127.0.0.1:' + server.httpServer.address().port;
      await checkQueue(browser, address, false);
      await checkQueue(browser, address, true);
      console.log('External review queue passed on desktop and phone.');
    } finally { await browser.close(); }
  } finally { await server.close(); }
} finally { await rm(temporary, { recursive: true, force: true }); }
