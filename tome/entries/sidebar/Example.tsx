import { useState } from 'react';
import { EmptyState, ListTile, Sidebar, type NavigationItem } from '@arcanearts/react';
import { Archive, Inbox, Star } from 'lucide-react';

export type Settings = { rail: boolean; badges: boolean };
const folders = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox size={18} />, unread: 2, messages: [['Mara Lin', 'Thursday proofs'], ['Theo Park', 'Studio booking'], ['Northside Print', 'Invoice 2041']] },
  { id: 'starred', label: 'Starred', icon: <Star size={18} />, unread: 0, messages: [['Northside Print', 'Invoice 2041']] },
  { id: 'archive', label: 'Archive', icon: <Archive size={18} />, unread: 0, messages: [] },
] as const;

export default function Example({ rail, badges }: Settings) {
  const [activeId, setActiveId] = useState('inbox');
  const folder = folders.find(item => item.id === activeId) ?? folders[0];
  const items: NavigationItem[] = folders.map(({ id, label, icon, unread }) => ({ id, label, icon, badge: badges && unread ? unread : undefined }));
  return <div className="nav-sample" data-layout="sidebar">
    <Sidebar label="Mail folders" items={items} activeId={activeId} onNavigate={setActiveId} rail={rail} />
    <FolderContents folder={folder} />
  </div>;
}

function FolderContents({ folder }: { folder: typeof folders[number] }) {
  return <section aria-label={folder.label}><h3>{folder.label}</h3>
    {folder.messages.length ? <ul className="example-rows">{folder.messages.map(([from, subject]) =>
      <li key={subject}><ListTile title={from} description={subject} /></li>)}</ul>
      : <EmptyState icon={<Archive size={20} />} title="Nothing archived" description="Archived messages appear here." />}
  </section>;
}
