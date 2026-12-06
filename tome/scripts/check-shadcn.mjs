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

export async function checkLoadingAndSlider(page, address) {
  await page.goto(address + '/#/components/skeleton');
  const card = page.locator('.skeleton-proof');
  const wait = page.locator('.proof-specimen [role=status]');
  await expect(wait).toHaveText('Proof ready');
  const before = await card.boundingBox();
  await page.getByRole('button', { name: 'Reload proof' }).click();
  await expect(wait).toHaveText('Loading proof');
  await expect(card.locator('.arc-skeleton')).toHaveCount(3);
  const after = await card.boundingBox();
  expect([after.width, after.height]).toEqual([before.width, before.height]);
  await expect(wait).toHaveText('Proof ready');
  await page.goto(address + '/#/components/slider');
  const thumb = page.getByRole('slider', { name: 'Ink opacity' });
  await thumb.press('End');
  await thumb.press('ArrowLeft');
  await expect(thumb).toHaveAttribute('aria-valuetext', '95%');
  await expect(page.getByAltText('Registration proof')).toHaveCSS('opacity', '0.95');
  await thumb.press('Home');
  await expect(thumb).toHaveAttribute('aria-valuenow', '0');
  await page.locator('.arc-slider-control').click();
  await expect(thumb).toHaveAttribute('aria-valuenow', '50');
  await page.getByLabel('Mode', { exact: true }).selectOption('locked');
  await expect(thumb).toBeDisabled();
  await page.locator('.arc-slider-control').click({ position: { x: 10, y: 20 } });
  await expect(thumb).toHaveAttribute('aria-valuenow', '50');
}
