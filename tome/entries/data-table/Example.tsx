import { useState } from 'react';
import { DataTable, type DataColumn } from '@arcanearts/react';

export type Settings = { sortable: boolean; selection: boolean; striped: boolean; sticky: boolean; pin: boolean; compact: boolean; empty: boolean };
const proofs = [
  { name: 'Cover', sheets: 40, operator: 'Marina' }, { name: 'Endpapers', sheets: 16, operator: 'Jo' },
  { name: 'Colophon', sheets: 8, operator: 'Rey' }, { name: 'First signature', sheets: 60, operator: 'Jo' },
  { name: 'Spot plate', sheets: 20, operator: 'Marina' }, { name: 'Binding proof', sheets: 32, operator: 'Rey' },
];
type Proof = typeof proofs[number];

export default function Example({ sortable, selection, striped, sticky, pin, compact, empty }: Settings) {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const columns: DataColumn<Proof>[] = [
    { id: 'name', heading: 'Proof', cell: row => row.name, width: 155, compare: sortable ? (left, right) => left.name.localeCompare(right.name) : undefined },
    { id: 'sheets', heading: 'Sheets', cell: row => row.sheets, width: 90, compare: sortable ? (left, right) => left.sheets - right.sheets : undefined, numeric: true },
    { id: 'operator', heading: 'Operator', cell: row => row.operator, width: 150 },
  ];
  const rows = empty ? [] : proofs;
  return <div className="collection-specimen"><DataTable label="Proof schedule" columns={columns} rows={rows} rowId={row => row.name}
    striped={striped} compact={compact} stickyHeader={sticky} pinnedColumns={pin ? 1 : 0} maxHeight={225}
    selection={selection ? { ids, onChange: setIds, rowLabel: row => row.name } : undefined}
    footer={!sortable ? column => column.id === 'name' ? 'Total' : column.id === 'sheets' ? rows.reduce((sum, row) => sum + row.sheets, 0) : null : undefined} /></div>;
}
