import { ArcaneArtsLogo } from '@arcanearts/react';

export type Settings = { size: number; inheritColor: boolean; decorative: boolean };

export default function Example({ size, inheritColor, decorative }: Settings) {
  return <ArcaneArtsLogo size={size} color={inheritColor ? 'currentColor' : undefined}
    label={decorative ? '' : 'Arcane Arts'} />;
}
