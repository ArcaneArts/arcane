import { useState } from 'react';
import { ConfirmDialog, ListTile, Menu, MenuTarget, type MenuActionGroup } from '@arcanearts/react';
import { Archive, Ellipsis, Mail, MailOpen, Trash2 } from 'lucide-react';

export type Settings = { descriptions: boolean; deletable: boolean };
const initial = [
  { id: 'proofs', from: 'Mara Lin', subject: 'Thursday proofs', unread: true },
  { id: 'booking', from: 'Theo Park', subject: 'Studio booking', unread: true },
  { id: 'invoice', from: 'Northside Print', subject: 'Invoice 2041', unread: false },
];

export default function Example({ descriptions, deletable }: Settings) {
  const [messages, setMessages] = useState(initial);
  const [status, setStatus] = useState('Right-click or hold a row');
  const [deleting, setDeleting] = useState<typeof initial[number]>();
  const update = (id: string, change: Partial<typeof initial[number]>) =>
    setMessages(list => list.map(message => message.id === id ? { ...message, ...change } : message));
  const remove = (id: string) => setMessages(list => list.filter(message => message.id !== id));

  return <div className="example-panel">
    <ul className="example-rows" aria-label="Messages">{messages.map(message => {
      const groups: MenuActionGroup[] = [
        { id: 'state', actions: [
          { id: 'read', label: message.unread ? 'Mark as read' : 'Mark as unread', icon: message.unread ? <MailOpen size={16} /> : <Mail size={16} />,
            onSelect: () => { update(message.id, { unread: !message.unread }); setStatus(`${message.subject} marked as ${message.unread ? 'read' : 'unread'}`); } },
          { id: 'archive', label: 'Archive', icon: <Archive size={16} />, onSelect: () => { remove(message.id); setStatus(`${message.subject} archived`); } },
        ] },
        ...(deletable ? [{ id: 'remove', actions: [{ id: 'delete', label: 'Delete', icon: <Trash2 size={16} />, destructive: true, onSelect: () => setDeleting(message) }] }] : []),
      ];
      const label = `Actions for ${message.subject}`;
      return <li key={message.id}><MenuTarget label={label} groups={groups}>
        <ListTile mode="action" title={message.from} description={descriptions ? message.subject : undefined} emphasized={message.unread}
          onPress={() => { update(message.id, { unread: false }); setStatus(`Opened ${message.subject}`); }}
          actions={<Menu label={label} groups={groups} iconOnly icon={<Ellipsis size={18} />} />} />
      </MenuTarget></li>;
    })}</ul>
    <ConfirmDialog open={Boolean(deleting)} onOpenChange={open => { if (!open) setDeleting(undefined); }}
      title="Delete this message?" description={`“${deleting?.subject ?? ''}” moves to Trash. Nothing real is deleted.`}
      confirmLabel="Delete" destructive onConfirm={() => { if (deleting) { remove(deleting.id); setStatus(`${deleting.subject} deleted`); } }} />
    <output>{status}</output>
  </div>;
}
