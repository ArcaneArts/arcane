import { useState } from 'react';
import { Sidebar } from '@arcanearts/react';
import { Inbox, Star, Archive } from 'lucide-react';

export type Settings = { rail: boolean };
export default function Example({ rail }: Settings) {
  const [activeId, onNavigate] = useState('Inbox');
  const items = [
    { id: 'Inbox', label: 'Inbox', icon: <Inbox size={18} /> },
    { id: 'Starred', label: 'Starred', icon: <Star size={18} /> },
    { id: 'Archive', label: 'Archive', icon: <Archive size={18} /> },
  ];
  return <div className="nav-sample" data-layout="sidebar">
    <Sidebar label="Mail folders" items={items} activeId={activeId} onNavigate={onNavigate} rail={rail} />
    <section aria-label={activeId}><strong>{activeId}</strong><p>{activeId === 'Inbox' ? 'New messages' : activeId === 'Starred' ? 'Saved for later' : 'Archived messages'}</p></section>
  </div>;
}
