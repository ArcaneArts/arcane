import { AnimatedSurface, type AnimatedSurfaceVariant } from '@arcanearts/react';

export const variants = ['lens', 'cascade', 'flower', 'prism', 'orb', 'gem', 'glyph', 'arcane-1', 'arcane-2', 'arcane-3', 'arcane-4', 'arcane-5', 'arcane-6',
  'loader', 'lux', 'bump', 'ping', 'reactor', 'star'] as const satisfies readonly AnimatedSurfaceVariant[];
export const colors = ['periwinkle', 'ice', 'amber'] as const;
const palette = { periwinkle: '#9daafa', ice: '#9cd8ea', amber: '#f7bd8a' };
export type Settings = { variant: AnimatedSurfaceVariant; color: typeof colors[number]; playing: boolean; tempo: number; intensity: number };

export default function Example({ color, ...settings }: Settings) {
  return <div className="animated-specimen"><AnimatedSurface {...settings} color={palette[color]}
    label={settings.variant === 'loader' ? 'Rendering preview' : `${settings.variant} effect`} /></div>;
}
