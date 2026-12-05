import { useState } from 'react';
import { DataTable, Pagination, SearchField, type DataColumn } from '@arcanearts/react';

export type Settings = { density: 'regular' | 'compact' };
const editions = ['Winter reader', 'Field atlas', 'Press journal', 'Colour studies'];
const parts = ['Cover', 'Endpapers', 'Contents', 'Title page', 'Index', 'Colophon'];
const register = editions.flatMap(edition => parts.map(part => ({ id: edition + '/' + part, edition, part })));
type Proof = typeof register[number];
const columns: DataColumn<Proof>[] = [
  { id: 'edition', heading: 'Edition', cell: row => row.edition, compare: (a, b) => a.edition.localeCompare(b.edition) },
  { id: 'part', heading: 'Proof', cell: row => row.part, compare: (a, b) => a.part.localeCompare(b.part) },
];

export default function Example({ density }: Settings) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [ids, setIds] = useState<Set<string>>(new Set());
  const rows = register.filter(row => row.id.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="collection-specimen">
    <SearchField label="Find a register entry" value={query} onChange={value => { setQuery(value); setPage(1); }} />
    <DataTable label="Proof register" rows={rows} columns={columns} rowId={row => row.id} pagination={{ page, pageSize }}
      compact={density === 'compact'} empty="No matching proofs." selection={{ ids, onChange: setIds, rowLabel: row => row.id }} />
    <Pagination total={rows.length} page={page} pageSize={pageSize} pageSizes={[5, 10, 20]} onPageChange={setPage}
      onPageSizeChange={size => { setPageSize(size); setPage(1); }} />
  </div>;
}
