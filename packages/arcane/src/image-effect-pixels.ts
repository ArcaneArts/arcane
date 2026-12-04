export type ImageEffectKind = 'original' | 'edge' | 'frost' | 'invert' | 'pixelate' | 'pixelate-blur' | 'rgb' | 'warp';

type PixelOptions = { effect: ImageEffectKind; strength: number; scale: number; angle: number; phase: number };

export function paintImageEffect(source: ImageData, destination: ImageData, { effect, strength, scale, angle, phase }: PixelOptions) {
  const { width, height, data } = source;
  const output = destination.data;
  const block = Math.max(1, Math.round(scale));
  const edgeStep = Math.max(1, Math.round(scale / 4));
  const offsetX = Math.round(Math.cos(angle) * scale * strength);
  const offsetY = Math.round(Math.sin(angle) * scale * strength);
  const amplitude = scale * strength;
  const frequency = 6 / Math.max(width, height);
  const index = (column: number, row: number) =>
    (Math.min(height - 1, Math.max(0, row)) * width + Math.min(width - 1, Math.max(0, column))) * 4;
  const read = (offset: number) => data[offset] ?? 0;
  const luminance = (offset: number) => 0.2126 * read(offset) + 0.7152 * read(offset + 1) + 0.0722 * read(offset + 2);

  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const target = (row * width + column) * 4;
      let sample = target;
      let red = target;
      let blue = target;
      let amount = strength;
      if (effect === 'pixelate' || effect === 'pixelate-blur') {
        sample = index(Math.floor(column / block) * block + Math.floor(block / 2), Math.floor(row / block) * block + Math.floor(block / 2));
      } else if (effect === 'warp') {
        sample = index(column + Math.round(amplitude * Math.sin(row * frequency + phase)),
          row + Math.round(amplitude * Math.sin(column * frequency * 1.7 - phase)));
        amount = 1;
      } else if (effect === 'frost') {
        const random = Math.imul((column ^ 14571), 2654435761) ^ Math.imul(row ^ 1291, 1597334677);
        const jitterX = ((random >>> 23) / 511 - .5) * amplitude * 2;
        const jitterY = (((random >>> 8) & 511) / 511 - .5) * amplitude * 2;
        sample = index(column + Math.round(jitterX), row + Math.round(jitterY));
        amount = 1;
      } else if (effect === 'rgb') {
        red = index(column + offsetX, row + offsetY);
        blue = index(column - offsetX, row - offsetY);
        amount = 1;
      }
      let edge = 1;
      if (effect === 'edge') {
        const horizontal = luminance(index(column + edgeStep, row)) - luminance(index(column - edgeStep, row));
        const vertical = luminance(index(column, row + edgeStep)) - luminance(index(column, row - edgeStep));
        edge = Math.min(1, Math.hypot(horizontal, vertical) / 100);
      }
      for (let channel = 0; channel < 3; channel++) {
        const original = read(target + channel);
        let value = read(sample + channel);
        if (effect === 'invert') value = 255 - original;
        if (effect === 'edge') value *= edge;
        if (effect === 'frost') value += ((channel === 0 ? 200 : 255) - value) * strength * .12;
        if (effect === 'rgb') value = read((channel === 0 ? red : channel === 2 ? blue : target) + channel);
        if (effect === 'pixelate-blur') {
          const centerX = sample / 4 % width;
          const centerY = Math.floor(sample / 4 / width);
          const radius = Math.max(1, Math.round(block / 2));
          value = (value * 2 + read(index(centerX - radius, centerY) + channel) + read(index(centerX + radius, centerY) + channel)
            + read(index(centerX, centerY - radius) + channel) + read(index(centerX, centerY + radius) + channel)) / 6;
        }
        output[target + channel] = original + (value - original) * amount;
      }
      const alpha = read(target + 3);
      output[target + 3] = effect === 'rgb' ? Math.max(read(red + 3), alpha, read(blue + 3)) :
        alpha + (read(sample + 3) - alpha) * amount;
    }
  }
}
