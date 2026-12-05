import { useState } from 'react';
import { BottomTabBar, EmptyState, ListTile, type NavigationItem } from '@arcanearts/react';
import { Archive, Inbox, Star } from 'lucide-react';

export type Settings = { disabledArchive: boolean; badges: boolean };
const folders = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox size={20} />, unread: 2, messages: [['Mara Lin', 'Thursday proofs'], ['Theo Park', 'Studio booking'], ['Northside Print', 'Invoice 2041']] },
  { id: 'starred', label: 'Starred', icon: <Star size={20} />, unread: 0, messages: [['Northside Print', 'Invoice 2041']] },
  { id: 'archive', label: 'Archive', icon: <Archive size={20} />, unread: 0, messages: [] },
] as const;

export default function Example({ disabledArchive, badges }: Settings) {
  const [activeId, setActiveId] = useState('inbox');
  const folder = folders.find(item => item.id === activeId) ?? folders[0];
  const items: NavigationItem[] = folders.map(({ id, label, icon, unread }) =>
    ({ id, label, icon, badge: badges && unread ? unread : undefined, disabled: id === 'archive' && disabledArchive }));
  return <div className="nav-sample" data-layout="bottom-tab-bar">
    <BottomTabBar label="Mail folders" items={items} activeId={activeId} onNavigate={setActiveId} />
    <section aria-label={folder.label}><h3>{folder.label}</h3>
      {folder.messages.length ? <ul className="example-rows">{folder.messages.map(([from, subject]) =>
        <li key={subject}><ListTile title={from} description={subject} /></li>)}</ul>
        : <EmptyState icon={<Archive size={20} />} title="Nothing archived" description="Archived messages appear here." />}
    </section>
  </div>;
}
