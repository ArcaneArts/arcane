import { ParameterField } from '@arcanearts/react';
import { Diamond } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Arcane Arts Logo', section: 'components', category: 'Display', icon: Diamond,
  description: 'The scalable Arcane Arts mark, with optional tint and accessible name.', Example,
  defaults: { size: 96, inheritColor: false, decorative: false },
  fields: (settings, change) => <>
    <ParameterField kind="range" label="Size" value={settings.size} min={16} max={128} onChange={size => change({ size })} />
    <ParameterField kind="toggle" label="Use text color" value={settings.inheritColor} onChange={inheritColor => change({ inheritColor })} />
    <ParameterField kind="toggle" label="Decorative" value={settings.decorative} onChange={decorative => change({ decorative })} />
  </>,
});
