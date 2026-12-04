import { ParameterField } from '@arcanearts/react';
import { TableRowsSplit } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

const switches = [['sortable', 'Sortable columns'], ['selection', 'Row selection'], ['striped', 'Alternate rows'],
  ['sticky', 'Sticky header'], ['pin', 'Pin first column'], ['compact', 'Compact rows'], ['empty', 'No data']] as const;

export default defineEntry<Settings>({ title: 'Data Table', section: 'components', category: 'Data', icon: TableRowsSplit,
  description: 'Read a static table or sort and select rows in a scrollable table.', Example,
  defaults: { sortable: true, selection: true, striped: true, sticky: true, pin: true, compact: false, empty: false },
  fields: (settings, change) => switches.map(([key, label]) => <ParameterField key={key} kind="toggle" label={label}
    value={settings[key]} onChange={value => change({ [key]: value })} />),
  thumbnail: () => <div className="screen-art"><strong>Proof · Sheets</strong><span>Cover · 40</span><span>Endpapers · 16</span></div>,
});
