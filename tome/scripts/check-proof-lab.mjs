import { expect } from '@playwright/test';

export async function checkProofLab(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/screens/proof-lab`);
    const screen = page.getByRole('region', { name: 'Proof inspection' });
    const chart = screen.locator('.arc-image-effect');
    const compare = screen.getByRole('button', { name: 'Show original' });
    await expect(chart).toHaveAttribute('data-renderer', 'canvas');
    await compare.press('Enter');
    await expect(compare).toHaveAttribute('aria-pressed', 'true');
    await expect(chart).toHaveAttribute('data-renderer', 'image');
    await screen.getByRole('tab', { name: 'Notes' }).click();
    await expect(screen.getByRole('heading', { name: 'Registration checklist' })).toBeVisible();
    await screen.getByRole('tab', { name: 'Proof' }).click();
    await expect(compare).toHaveAttribute('aria-pressed', 'true');
    await compare.click();
    await page.getByLabel('Proof filter').selectOption('edge');
    await expect(chart).toHaveAttribute('data-effect', 'edge');
    await page.getByRole('switch', { name: 'Glass controls' }).uncheck();
    await expect(screen.locator('.arc-glass')).toHaveAttribute('data-appearance', 'flat');
    await screen.getByRole('button', { name: 'Check proof' }).click();
    await expect(screen.getByRole('status')).toHaveText('Checking proof');
    await expect(screen.locator('.proof-lab-loader svg')).toBeVisible();
    await expect(screen.getByRole('status')).toHaveText('Proof checked');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(chart).toHaveAttribute('data-effect', 'rgb');
    await expect(screen.getByRole('status')).toHaveText('Awaiting check');
    await expect(screen.locator('.arc-glass')).toHaveAttribute('data-appearance', 'blur');
    expect(await screen.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThan(2);
  }
}
