import { ListFilter } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Combobox', section: 'components', category: 'Inputs', icon: ListFilter,
  description: 'Find a reviewer by typing their name.', Example, defaults: { roster: 'available' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><small>Reviewer</small><strong>Mira Chen ▾</strong></div>,
  fields: (settings, change) => <Choice label="Roster" value={settings.roster}
    choices={['available', 'all'] as const} onChange={roster => change({ roster })} />,
});
