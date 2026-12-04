import { Search } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Search Field', section: 'components', category: 'Inputs', icon: Search,
  description: 'Filter a list with an inline or expandable search box.', Example, defaults: { mode: 'inline' },
  fields: (settings, change) => <Choice label="Presentation" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />,
});
