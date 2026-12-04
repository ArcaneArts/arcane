import { ParameterField } from '@arcanearts/react';
import { Layers3 } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { tones, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Fancy Icon', section: 'components', category: 'Display', icon: Layers3,
  description: 'Set an icon on a small themed tile.', Example, defaults: { size: 20, tone: 'accent' },
  fields: (settings, change) => <>
    <Choice label="Tone" value={settings.tone} choices={tones} onChange={tone => change({ tone })} />
    <ParameterField kind="range" label="Icon size" value={settings.size} min={12} max={36} step={1} onChange={size => change({ size })} />
  </>,
});
