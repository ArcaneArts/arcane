import { useState } from 'react';
import { SearchField, type SearchFieldProps } from '@arcanearts/react';

export const modes = ['inline', 'expandable'] as const;
export type Settings = { mode: NonNullable<SearchFieldProps['mode']> };
const titles = ['First proof', 'Illustrated edition', 'Printer’s guide'];

export default function Example({ mode }: Settings) {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState<string>();
  const results = titles.filter(title => title.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="input-example">
    <SearchField label="Search edition titles" value={query} onChange={setQuery} mode={mode} onSearch={setSubmitted} />
    {results.length ? <ul>{results.map(title => <li key={title}>{title}</li>)}</ul> : <p>No matches</p>}
    {submitted !== undefined && <output>Submitted: {submitted || '(empty)'}</output>}
  </div>;
}
