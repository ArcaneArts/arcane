import { ParameterField } from '@arcanearts/react';
import { ScanLine } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { effects, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Image Effect', section: 'components', category: 'Effects', icon: ScanLine,
  description: 'Filter a picture with edge detection, frost, color separation, or distortion.', Example,
  defaults: { effect: 'rgb', strength: 1, scale: 8, angle: 0, animate: false },
  fields: (settings, change) => <>
    <Choice label="Effect" value={settings.effect} choices={effects} onChange={effect => change({ effect })} />
    <ParameterField kind="range" label="Strength" value={settings.strength} min={0} max={1} step={.05} onChange={strength => change({ strength })} />
    {settings.effect !== 'original' && settings.effect !== 'invert' && <ParameterField kind="range" label="Scale" value={settings.scale} min={1} max={32} onChange={scale => change({ scale })} />}
    {settings.effect === 'rgb' && <ParameterField kind="range" label="Separation angle" value={settings.angle} min={0} max={360} step={15} onChange={angle => change({ angle })} />}
    {settings.effect === 'warp' && <ParameterField kind="toggle" label="Animate warp" value={settings.animate} onChange={animate => change({ animate })} />}
  </>,
  thumbnail: () => <img width="320" height="120" src="./tome-registration.svg" alt="" />,
});
