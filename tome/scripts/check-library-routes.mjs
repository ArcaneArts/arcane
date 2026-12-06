import { expect } from '@playwright/test';

export async function checkLibraryRoutes(page, address) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(address + '/#/components');
  const nav = page.getByRole('navigation', { name: 'Library', exact: true });
  const link = name => nav.getByRole('link', { name, exact: true });
  await expect(link('Components')).toHaveAttribute('aria-expanded', 'true');
  await expect(link('Navigation')).toHaveCount(0);
  await link('Showcase').press('Enter');
  await expect(page.getByRole('heading', { name: 'Showcase', exact: true })).toBeVisible();
  const card = page.getByRole('link', { name: 'Specimen Frame', exact: true });
  await card.click();
  await page.getByRole('button', { name: 'Close playground' }).click();
  await expect(card).toBeFocused();
  await expect(link('Showcase')).toHaveAttribute('aria-current', 'page');
  await link('Components').click();
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText('Components');
  await link('Screens').click();
  await expect(link('Showcase')).toHaveCount(0);
  await link('Navigation').click();
  await page.reload();
  await expect(link('Navigation')).toHaveAttribute('aria-current', 'page');
  await page.setViewportSize({ width: 390, height: 780 });
  await expect(link('Screens')).toHaveAttribute('aria-current', 'page');
  const sections = page.getByRole('navigation', { name: 'Screens sections' });
  await sections.getByRole('link', { name: 'Workflow' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Workflow');
  await page.goBack();
  await expect(sections.getByRole('link', { name: 'Navigation' })).toHaveAttribute('aria-current', 'page');
  await link('Screens').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Screens');
}
