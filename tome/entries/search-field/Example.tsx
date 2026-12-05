import { useState } from 'react';
import { Button, EmptyState, ListTile, SearchField, type SearchFieldProps } from '@arcanearts/react';
import { SearchX, UserRound } from 'lucide-react';

export const modes = ['inline', 'expandable'] as const;
export type Settings = { mode: NonNullable<SearchFieldProps['mode']> };
const people = [
  { name: 'Mara Lin', role: 'Art director' },
  { name: 'Theo Park', role: 'Photographer' },
  { name: 'Ada Okafor', role: 'Copy editor' },
  { name: 'Northside Print', role: 'Printer' },
];

export default function Example({ mode }: Settings) {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState<string>();
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = people.filter(person => terms.every(term => `${person.name} ${person.role}`.toLowerCase().includes(term)));
  return <div className="example-panel">
    <SearchField label="Search people" placeholder="Search by name or role" value={query} onChange={setQuery} mode={mode} onSearch={setSubmitted} />
    {results.length ? <ul className="example-rows" aria-label="People">{results.map(person =>
      <li key={person.name}><ListTile title={person.name} description={person.role} leading={<UserRound size={17} />} /></li>)}</ul>
      : <EmptyState icon={<SearchX size={20} />} title="No one matches" description={`Nobody’s name or role includes “${query.trim()}”.`}
        action={<Button label="Clear search" variant="outline" onClick={() => setQuery('')} />} />}
    <output>{submitted !== undefined ? `Searched for ${submitted || 'everyone'}` : `${results.length} of ${people.length} people`}</output>
  </div>;
}
