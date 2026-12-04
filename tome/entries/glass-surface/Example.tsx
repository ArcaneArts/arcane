import { useState } from 'react';
import { ActionButton, GlassSurface, type GlassAppearance } from '@arcanearts/react';

export const appearances = ['flat', 'blur', 'ice', 'sparkle', 'liquid'] as const satisfies readonly GlassAppearance[];
export type Settings = { appearance: GlassAppearance; blur: number; tint: number; disabled: boolean };

export default function Example(settings: Settings) {
  const [inspected, setInspected] = useState(false);
  return <div className="glass-specimen">
    <img className="glass-specimen-art" src="/tome-registration.svg" alt="" />
    <GlassSurface {...settings} refractionSrc="/tome-registration.svg" className="glass-specimen-panel">
      <h3>Registration proof</h3>
      <ActionButton onClick={() => setInspected(current => !current)} label={inspected ? 'Clear inspection' : 'Mark inspected'} />
    </GlassSurface>
  </div>;
}
