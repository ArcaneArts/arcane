import { ParameterField } from '@arcanearts/react';
import { LayoutGrid } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Flow', section: 'components', category: 'Layout', icon: LayoutGrid,
  description: 'Arrange children in a row, column, wrap, or stack.', Example, defaults: { mode: 'wrap', gap: 8 },
  fields: (settings, change) => <>
    <Choice label="Arrangement" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="range" label="Gap" value={settings.gap} min={0} max={24} step={1} onChange={gap => change({ gap })} />
  </>,
});
