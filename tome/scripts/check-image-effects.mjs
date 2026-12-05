import { expect } from '@playwright/test';
import { sampleRows } from './check-edge-blur.mjs';

function fingerprint(canvas) {
  return canvas.evaluate(node => {
    const data = node.getContext('2d').getImageData(0, 0, node.width, node.height).data;
    let hash = 0;
    for (let index = 0; index < data.length; index += 3) hash = Math.imul(hash ^ data[index], 16777619);
    return hash;
  });
}

export async function checkImageEffects(page, address, { verifyBlurPixels }) {
  const reset = page.getByRole('button', { name: 'Reset parameters and preview' });
  for (const width of [1240, 390]) {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 720 });
    await page.goto(`${address}/#/components/image-effect`);
    const image = page.locator('.arc-image-effect');
    const canvas = image.locator('canvas');
    const effect = page.getByLabel('Effect', { exact: true });
    await expect(image).toHaveAttribute('data-renderer', 'canvas');
    const hashes = new Set([await fingerprint(canvas)]);
    for (const name of ['invert', 'edge', 'frost', 'pixelate', 'pixelate-blur', 'warp']) {
      await effect.selectOption(name);
      await expect.poll(async () => hashes.has(await fingerprint(canvas)), { message: `${name} must paint distinct pixels` }).toBe(false);
      hashes.add(await fingerprint(canvas));
    }
    await page.getByRole('switch', { name: 'Animate warp' }).check();
    await expect(canvas).toHaveAttribute('width', '320');
    const still = await fingerprint(canvas);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect.poll(() => fingerprint(canvas)).not.toBe(still);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(() => fingerprint(canvas)).toBe(still);
    await effect.selectOption('original');
    await expect(image).toHaveAttribute('data-renderer', 'image');
    await expect(image.getByRole('img')).toBeVisible();
    await reset.click();
    await expect(effect).toHaveValue('rgb');

    await page.goto(`${address}/#/components/glass-surface`);
    const glass = page.locator('.arc-glass');
    const backdrop = glass.locator('.arc-glass-backdrop');
    await expect(backdrop).toHaveCSS('backdrop-filter', 'blur(12px)');
    if (verifyBlurPixels && width === 1240) {
      await page.addStyleTag({ content: `
        .glass-specimen { background: repeating-linear-gradient(90deg,#fff 0 2px,#000 2px 4px); }
        .glass-specimen-art,.arc-glass-content { visibility: hidden; }
      ` });
      const box = await backdrop.boundingBox();
      const [inside, outside] = await sampleRows(page, [
        { y: Math.round(box.y + box.height / 2), left: Math.ceil(box.x + 30), right: Math.floor(box.x + box.width - 30) },
        { y: Math.floor(box.y - 14), left: Math.ceil(box.x + 30), right: Math.floor(box.x + box.width - 30) },
      ]);
      expect(outside).toBeGreaterThan(200);
      expect(inside).toBeLessThan(35);
      await page.reload();
    }
    await glass.getByRole('button', { name: 'Mark inspected' }).press('Enter');
    await expect(glass.getByRole('button', { name: 'Clear inspection' })).toBeFocused();
    const appearance = page.getByLabel('Appearance', { exact: true });
    for (const name of ['flat', 'ice', 'sparkle', 'liquid']) {
      await appearance.selectOption(name);
      await expect(glass).toHaveAttribute('data-appearance', name);
    }
    await expect(glass.locator('svg image')).toHaveAttribute('href', './tome-registration.svg');
    await page.getByRole('switch', { name: 'Disable glass' }).check();
    await expect(backdrop).toHaveCSS('backdrop-filter', 'none');
    await expect(glass.locator('svg image')).toHaveCount(0);
    await reset.click();
    await expect(glass.getByRole('button', { name: 'Mark inspected' })).toBeVisible();
    await expect(glass).toHaveAttribute('data-appearance', 'blur');
  }

  const fallback = await page.context().browser().newPage();
  try {
    await fallback.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...options) {
        return type === '2d' ? null : getContext.call(this, type, ...options);
      };
    });
    await fallback.goto(`${address}/#/components/image-effect`);
    const image = fallback.locator('.arc-image-effect');
    await expect(image).toHaveAttribute('data-renderer', 'image');
    await expect.poll(() => image.getByRole('img').evaluate(node => node.naturalWidth)).toBeGreaterThan(0);
  } finally { await fallback.close(); }
}
