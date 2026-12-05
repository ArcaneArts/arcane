import { ParameterField, TopBar } from '@arcanearts/react';
import { PanelTop, Search } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Top Bar', section: 'components', category: 'Navigation', icon: PanelTop,
  description: 'Keep a destination title and its actions above scrolling content.', Example, defaults: { title: 'Print processes', search: true },
  thumbnail: () => <div className="specimen-paper specimen-stack"><TopBar title="Print processes" actions={<Search size={16} />} /></div>,
  fields: (s, change) => <>
    <ParameterField kind="text" label="Bar title" value={s.title} onChange={title => change({ title })} />
    <ParameterField kind="toggle" label="Show search" value={s.search} onChange={search => change({ search })} />
  </>,
});
