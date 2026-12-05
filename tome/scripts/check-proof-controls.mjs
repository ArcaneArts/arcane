import { expect } from '@playwright/test';

export async function checkFilters(page, address, touch = false) {
  if (!touch) await page.setViewportSize({ width: 1280, height: 800 });
  const activate = locator => touch ? locator.tap() : locator.click();
  await page.goto(address + '/#/screens/project-studio');
  const trigger = page.getByRole('button', { name: 'Filters', exact: true });
  await activate(trigger);
  const panel = page.getByRole('dialog', { name: 'Filter proofs' });
  await expect(panel).toBeVisible();
  if (touch) {
    const bounds = await panel.boundingBox();
    expect(Math.round(bounds.y + bounds.height)).toBe(page.viewportSize().height);
  }
  const field = panel.getByRole('combobox', { name: 'Assignee' });
  await field.fill('nobody');
  await expect(panel.getByText('No matches')).toBeVisible();
  await field.press('Escape');
  await expect(panel).toBeVisible();
  await expect(field).toHaveAttribute('aria-expanded', 'false');
  await field.fill('Mira');
  if (touch) await activate(panel.getByRole('option', { name: 'Mira Chen' }));
  else { await field.press('ArrowDown'); await field.press('Enter'); }
  await expect(field).toHaveValue('Mira Chen');
  if (touch) await activate(panel.getByRole('button', { name: 'Close dialog' }));
  else await field.press('Escape');
  await expect(trigger).toBeFocused();
  const rows = page.getByRole('list', { name: 'Proofs' }).getByRole('listitem');
  await expect(rows).toHaveCount(2);
  await activate(rows.first().getByRole('button'));
  await activate(page.getByRole('button', { name: 'Close dialog' }));
  await expect(rows).toHaveCount(2);
  await activate(page.getByRole('button', { name: 'Find a proof' }));
  const search = page.getByRole('searchbox', { name: 'Find a proof' });
  await search.fill('key');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Contour key');
  await search.fill('Island');
  await expect(page.getByText('No matching proofs', { exact: true })).toBeVisible();
  await search.fill('');
  await activate(trigger);
  await activate(panel.getByRole('button', { name: 'Clear filter' }));
  if (touch) await activate(panel.getByRole('button', { name: 'Close dialog' }));
  else await page.mouse.click(6, 6);
  await expect(panel).toHaveCount(0);
  await expect(rows).toHaveCount(6);
  if (touch) return;
  await page.goto(address + '/#/components/combobox');
  await page.getByLabel('Roster', { exact: true }).selectOption('all');
  const reviewer = page.getByRole('combobox', { name: 'Reviewer' });
  await reviewer.press('ArrowDown');
  const unavailable = page.getByRole('option', { name: 'Leo Grant' });
  await expect(unavailable).toBeDisabled();
  await reviewer.press('ArrowDown');
  await reviewer.press('Enter');
  await expect(reviewer).toHaveValue('Imani Cole');
  await page.goto(address + '/#/components/tooltip');
  const undo = page.getByRole('button', { name: 'Undo last edit' });
  await undo.focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await undo.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
  await expect(undo).toBeFocused();
  await undo.press('Enter');
  await expect(page.getByText('Revision 3', { exact: true })).toBeVisible();
}

export async function checkFiles(page, address) {
  await page.goto(address + '/#/screens/project-studio');
  const proof = page.getByRole('button', { name: /^Estuary foldout/ });
  await proof.click();
  const input = page.getByLabel('Revised proof', { exact: true });
  const pdf = { name: 'revision.pdf', mimeType: 'application/pdf', buffer: Buffer.from('local fixture') };
  await input.setInputFiles(pdf);
  await expect(page.getByText(pdf.name, { exact: true })).toBeVisible();
  const drop = (name, bytes) => page.locator('.arc-dropzone').evaluate((node, { name, bytes }) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File([new Uint8Array(bytes)], name));
    node.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
  }, { name, bytes });
  await drop('notes.txt', 1);
  await expect(page.getByRole('alert')).toContainText('.pdf');
  await drop('large.pdf', 5242881);
  await expect(page.getByRole('alert')).toContainText('smaller');
  await expect(page.getByText(pdf.name, { exact: true })).toBeVisible();
  await drop('cover.png', 8);
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await proof.click();
  await expect(page.getByText('cover.png', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Remove file' }).click();
  await input.setInputFiles(pdf);
  await page.getByRole('button', { name: 'Remove file' }).click();
  await input.setInputFiles(pdf);
  await expect(page.getByText(pdf.name, { exact: true })).toBeVisible();
  await page.goto(address + '/#/components/inline-alert');
  await page.getByRole('button', { name: 'Retry preview' }).click();
  await expect(page.getByText('Preview ready.', { exact: true })).toBeVisible();
}

export async function checkPagination(page, address) {
  await page.goto(address + '/#/components/pagination');
  const nav = page.getByRole('navigation', { name: 'Pagination' });
  const next = nav.getByRole('button', { name: 'Next' });
  const previous = nav.getByRole('button', { name: 'Previous' });
  const selected = page.getByRole('checkbox', { name: 'Select Winter reader/Cover', exact: true });
  await expect(previous).toBeDisabled();
  await selected.check();
  await page.getByRole('button', { name: 'Edition' }).click();
  await expect(selected).toHaveCount(0);
  await expect(page.getByRole('cell', { name: 'Colour studies', exact: true })).toHaveCount(5);
  for (let i = 0; i < 3; i++) await next.click();
  await expect(selected).toBeChecked();
  await next.click();
  await expect(next).toBeDisabled();
  await expect(nav.getByRole('status')).toContainText('21–24 of 24');
  await expect(page.locator('.arc-table tbody tr')).toHaveCount(4);
  const search = page.getByRole('searchbox', { name: 'Find a register entry' });
  await search.fill('cover');
  await expect(page.getByRole('cell', { name: 'Cover', exact: true })).toHaveCount(4);
  await expect(selected).toBeChecked();
  await search.fill('missing');
  await expect(nav.getByRole('status')).toHaveText('0 results');
  await expect(next).toBeDisabled();
  await expect(previous).toBeDisabled();
  await search.fill('');
  await nav.getByLabel('Rows per page').selectOption('10');
  await expect(page.locator('.arc-table tbody tr')).toHaveCount(10);
  await expect(nav.getByRole('status')).toContainText('1–10 of 24');
}
