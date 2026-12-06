import { expect } from '@playwright/test';

export async function checkIdentity(page, address) {
  await page.goto(address + '/#/components/avatar');
  const specimen = page.locator('.preview-surface .arc-avatar');
  await expect(specimen.locator('img')).toBeVisible();
  const size = await specimen.boundingBox();
  for (const state of ['absent', 'failed']) {
    await page.getByLabel('Image', { exact: true }).selectOption(state);
    await expect(specimen).toHaveText('PS');
    const fallback = await specimen.boundingBox();
    expect([fallback.width, fallback.height]).toEqual([size.width, size.height]);
    await expect(specimen).toHaveAttribute('aria-hidden', 'true');
  }
  await page.goto(address + '/#/screens/project-studio');
  const proof = page.getByRole('button', { name: /^Estuary foldout/ });
  await expect(proof.locator('.arc-badge')).toHaveText('Awaiting review');
  await expect(proof.locator('.arc-avatar')).toHaveText('MC');
  await proof.click();
  await page.getByRole('button', { name: 'Approve proof' }).click();
  await expect(proof.locator('.arc-badge')).toHaveText('Approved for press');
}
