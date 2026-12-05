import { expect } from '@playwright/test';

export async function sampleRows(page, rows) {
  const screenshot = (await page.screenshot()).toString('base64');
  return page.evaluate(async ({ screenshot, rows }) => {
    const image = new Image();
    image.src = `data:image/png;base64,${screenshot}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    return rows.map(({ y, left, right }) => {
      const { data } = context.getImageData(left, y, right - left, 1);
      const channels = Array.from({ length: right - left }, (_, index) => data[index * 4]);
      return Math.max(...channels) - Math.min(...channels);
    });
  }, { screenshot, rows });
}

export async function checkEdgeBlur(browser, address, { verifyPixels }) {
  const page = await browser.newPage({ viewport: { width: 390, height: 600 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  try {
    await page.goto(`${address}/#/components`);
    const fixture = `linear-gradient(90deg, #eee 50%, #111 50%) 0 0 / 144px 100% no-repeat,
      repeating-linear-gradient(90deg, #eee 0 2px, #111 2px 4px) 170px 0`;
    await page.addStyleTag({ content: `
      .shell { min-height: 180vh; background: ${fixture}; }
      .topbar-inner, .library-nav a, .workspace { visibility: hidden; }
    ` });
    for (const [bar, direction] of [['.topbar', 1], ['.library-nav', -1], ['.playground-header', 1]]) {
      if (bar === '.playground-header') {
        await page.goto(`${address}/#/components/edge-blur`);
        await page.addStyleTag({ content: `
          .playground-body { min-height: 180vh; }
          .playground-dialog { background: ${fixture}; }
          .playground-inner { visibility: hidden; }
        ` });
      }
      await page.evaluate(isDialog => {
        if (isDialog) document.querySelector('.playground-dialog').scrollTop = 80;
        else window.scrollTo(0, 80);
      }, bar === '.playground-header');
      const host = page.locator(bar);
      const blur = host.locator('.arc-edge-blur');
      await expect(blur).toHaveAttribute('data-edge', direction === 1 ? 'top' : 'bottom');
      await expect(blur.locator('.arc-edge-blur-band').last()).toHaveCSS('backdrop-filter', 'blur(16px)');
      if (!verifyPixels) continue;
      const box = await host.boundingBox();
      const body = Math.floor(box.y + box.height / 2);
      const edge = direction === 1 ? box.y + box.height : box.y;
      const [detail, backdrop, feather, outside] = await sampleRows(page, [
        { y: body, left: 236, right: 320 },
        { y: body, left: 30, right: 115 },
        { y: Math.floor(edge + direction * 12), left: 236, right: 320 },
        { y: Math.floor(edge + direction * 52), left: 236, right: 320 },
      ]);
      expect(backdrop, `${bar} must show broad shapes through its tint`).toBeGreaterThan(35);
      expect(detail, `${bar} must blur fine details, not just tint them`).toBeLessThan(backdrop / 3);
      expect(feather, `${bar} must soften the content past its edge`).toBeLessThan(outside - 25);
      expect(outside, `${bar} must leave content away from the edge sharp`).toBeGreaterThan(150);
    }
  } finally { await page.close(); }
}
