import { expect } from '@playwright/test';

export async function checkFilters(page, address, touch = false) {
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
  const rows = page.locator('.example-rows li');
  await expect(rows).toHaveCount(2);
  await activate(rows.first().getByRole('button'));
  await activate(page.getByRole('button', { name: 'Close dialog' }));
  await expect(rows).toHaveCount(2);
  await activate(trigger);
  await activate(panel.getByRole('button', { name: 'Clear filter' }));
  if (touch) await activate(panel.getByRole('button', { name: 'Close dialog' }));
  else await page.mouse.click(6, 6);
  await expect(panel).toHaveCount(0);
  await expect(rows).toHaveCount(6);
}
