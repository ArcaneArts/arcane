import { FancyIcon, type FancyIconProps } from '@arcanearts/react';
import { Layers3 } from 'lucide-react';

export const tones = ['neutral', 'accent'] as const;
export type Settings = Required<Pick<FancyIconProps, 'size' | 'tone'>>;

export default function Example({ size, tone }: Settings) {
  return <FancyIcon icon={<Layers3 />} label="Layers" size={size} tone={tone} />;
}
