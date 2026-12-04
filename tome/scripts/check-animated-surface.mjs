import { expect } from '@playwright/test';

export async function checkAnimatedSurface(page, address) {
  for (const width of [1240, 390]) {
    await page.setViewportSize({ width, height: 720 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${address}/#/components/animated-surface`);
    const panel = page.getByRole('dialog');
    const art = panel.locator('.arc-animated-surface');
    const variant = page.getByLabel('Variant', { exact: true });
    const drawn = new Set();
    for (const option of await variant.locator('option').allTextContents()) {
      await variant.selectOption(option);
      await expect(art).toBeVisible();
      const markup = await art.locator('.arc-effect-art').innerHTML();
      expect(drawn.has(markup), `${option} must have its own artwork`).toBe(false);
      drawn.add(markup);
    }
    await variant.selectOption('loader');
    await expect(panel.getByRole('status', { name: 'Rendering preview' })).toBeVisible();
    const spin = art.locator('.arc-effect-spin');
    await expect(spin).toHaveCSS('animation-name', 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await art.scrollIntoViewIfNeeded();
    await expect(spin).toHaveCSS('animation-name', 'arc-effect-spin');
    const transform = await spin.evaluate(node => getComputedStyle(node).transform);
    await expect.poll(() => spin.evaluate(node => getComputedStyle(node).transform)).not.toBe(transform);
    await page.getByRole('slider', { name: 'Tempo' }).press('End');
    await expect(spin).toHaveCSS('animation-duration', /0\.53/);
    await page.getByRole('switch', { name: 'Play motion' }).uncheck();
    await expect(spin).toHaveCSS('animation-name', 'none');
    await page.getByRole('button', { name: 'Reset parameters and preview' }).click();
    await expect(variant).toHaveValue('lens');
    await expect(spin).toHaveCSS('animation-duration', '8s');
    await page.emulateMedia({ reducedMotion: 'reduce' });
  }
}
