import { GlassSurface, ParameterField } from '@arcanearts/react';
import { Layers } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { appearances, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Glass Surface', section: 'components', category: 'Effects', icon: Layers,
  description: 'Place controls on flat, blurred, ice, sparkle, or liquid glass.', Example,
  defaults: { appearance: 'blur', blur: 12, tint: 52, disabled: false },
  fields: (settings, change) => <>
    <Choice label="Appearance" value={settings.appearance} choices={appearances} onChange={appearance => change({ appearance })} />
    <ParameterField kind="range" label="Blur radius" value={settings.blur} min={0} max={32} onChange={blur => change({ blur })} />
    <ParameterField kind="range" label="Tint" value={settings.tint} min={0} max={100} step={4} onChange={tint => change({ tint })} />
    <ParameterField kind="toggle" label="Disable glass" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </>,
  thumbnail: () => <div className="glass-cover"><GlassSurface tint={38}>Registration proof</GlassSurface></div>,
});
