import { ImageEffect, type ImageEffectKind } from '@arcanearts/react';

export const effects = ['original', 'edge', 'frost', 'invert', 'pixelate', 'pixelate-blur', 'rgb', 'warp'] as const satisfies readonly ImageEffectKind[];
export type Settings = { effect: ImageEffectKind; strength: number; scale: number; angle: number; animate: boolean };

export default function Example(settings: Settings) {
  return <div className="collection-specimen"><ImageEffect {...settings} src="./tome-registration.svg" alt="Blue and cream print registration chart" /></div>;
}
