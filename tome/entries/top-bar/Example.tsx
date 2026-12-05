import { useState } from 'react';
import { ListTile, ScreenLayout, SearchField, TopBar } from '@arcanearts/react';

export type Settings = { title: string; search: boolean };
const processes = ['Letterpress', 'Risograph', 'Screen print', 'Linocut', 'Etching', 'Lithography', 'Monotype', 'Woodcut'];

export default function Example({ title, search }: Settings) {
  const [query, setQuery] = useState('');
  return <div className="scene-bar-example"><ScreenLayout label={title} header={<TopBar title={title}
    actions={search && <SearchField mode="expandable" label="Find process" value={query} onChange={setQuery} />} />}>
    {processes.filter(name => !search || name.toLowerCase().includes(query.toLowerCase())).map(name => <ListTile key={name} title={name} />)}
  </ScreenLayout></div>;
}
