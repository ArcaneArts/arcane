import { ParameterField } from '@arcanearts/react';
import { CirclePlus } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { directions, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Floating Actions', section: 'components', category: 'Inputs', icon: CirclePlus,
  description: 'Open a small group of related commands.', Example, defaults: { direction: 'up', allowNote: true },
  fields: (settings, change) => <>
    <Choice label="Direction" value={settings.direction} choices={directions} onChange={direction => change({ direction })} />
    <ParameterField kind="toggle" label="Allow note" value={settings.allowNote} onChange={allowNote => change({ allowNote })} />
  </>,
});
