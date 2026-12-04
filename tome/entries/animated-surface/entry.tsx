import { AnimatedSurface, ParameterField } from '@arcanearts/react';
import { Sparkles } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { colors, variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Animated Surface', section: 'components', category: 'Effects', icon: Sparkles,
  description: 'Try a lens, geometric cascade, glyph, loader, or traveling light.', Example,
  defaults: { variant: 'lens', color: 'periwinkle', playing: true, tempo: 1, intensity: .85 },
  fields: (settings, change) => <>
    <Choice label="Variant" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <Choice label="Color" value={settings.color} choices={colors} onChange={color => change({ color })} />
    <ParameterField kind="toggle" label="Play motion" value={settings.playing} onChange={playing => change({ playing })} />
    <ParameterField kind="range" label="Tempo" value={settings.tempo} min={.25} max={3} step={.25} onChange={tempo => change({ tempo })} />
    <ParameterField kind="range" label="Intensity" value={settings.intensity} min={.2} max={1} step={.05} onChange={intensity => change({ intensity })} />
  </>,
  thumbnail: () => <div className="animated-specimen"><AnimatedSurface variant="lens" color="#9daafa" playing={false} /></div>,
});
