import { useState } from 'react';
import { Button, ListTile } from '@arcanearts/react';
import { AtSign, CalendarClock, Cloud, CreditCard, Mail, MessageSquare, Star, UserRound } from 'lucide-react';

export const modes = ['action', 'switch', 'checkbox', 'plain'] as const;
export const positions = ['trailing', 'leading'] as const;
export type Settings = { mode: typeof modes[number]; descriptions: boolean; actions: boolean; controlPosition: typeof positions[number] };

const messages = [
  { id: 'proofs', from: 'Mara Lin', subject: 'Thursday proofs', preview: 'The cover crop looks right…' },
  { id: 'booking', from: 'Theo Park', subject: 'Studio booking', preview: 'Can we move the shoot to Friday?' },
  { id: 'invoice', from: 'Northside Print', subject: 'Invoice 2041', preview: 'Due on 12 December' },
];

export default function Example(settings: Settings) {
  if (settings.mode === 'switch') return <NotificationSettings {...settings} />;
  if (settings.mode === 'checkbox') return <MessagePicker {...settings} />;
  if (settings.mode === 'plain') return <AccountDetails {...settings} />;
  return <MessageList {...settings} />;
}

function MessageList({ descriptions, actions }: Settings) {
  const [openId, setOpenId] = useState<string>();
  const [unread, setUnread] = useState(['proofs', 'booking']);
  const [starred, setStarred] = useState(['invoice']);
  const open = messages.find(message => message.id === openId);
  return <div className="example-panel">
    <ul className="example-rows" aria-label="Messages">{messages.map(message => <li key={message.id}>
      <ListTile mode="action" title={message.from} description={descriptions ? `${message.subject} · ${message.preview}` : undefined}
        leading={<Mail size={17} />} emphasized={unread.includes(message.id)} current={message.id === openId}
        onPress={() => { setOpenId(message.id); setUnread(ids => ids.filter(id => id !== message.id)); }}
        actions={actions && <Button label={`Star ${message.subject}`} iconOnly aria-pressed={starred.includes(message.id)}
          icon={<Star size={16} fill={starred.includes(message.id) ? 'currentColor' : 'none'} />}
          onClick={() => setStarred(ids => ids.includes(message.id) ? ids.filter(id => id !== message.id) : [...ids, message.id])} />} />
    </li>)}</ul>
    <output>{open ? `Opened ${open.subject}` : `${unread.length} unread`} · {starred.length} starred</output>
  </div>;
}

function NotificationSettings({ descriptions, controlPosition }: Settings) {
  const [enabled, setEnabled] = useState({ mentions: true, direct: true, summary: false });
  const rows = [
    { key: 'mentions', title: 'Mentions', description: 'When someone @mentions you', icon: <AtSign size={17} /> },
    { key: 'direct', title: 'Direct messages', description: 'From people you work with', icon: <MessageSquare size={17} /> },
    { key: 'summary', title: 'Weekly summary', description: 'Sent on Monday mornings', icon: <CalendarClock size={17} /> },
  ] as const;
  const on = rows.filter(row => enabled[row.key]).map(row => row.title.toLowerCase());
  return <div className="example-panel">
    <ul className="example-rows" aria-label="Notifications">{rows.map(row => <li key={row.key}>
      <ListTile mode="switch" title={row.title} description={descriptions ? row.description : undefined} leading={row.icon}
        controlPosition={controlPosition} value={enabled[row.key]} onChange={value => setEnabled(current => ({ ...current, [row.key]: value }))} />
    </li>)}</ul>
    <output>{on.length ? `Notify me about ${on.join(', ')}` : 'Notifications off'}</output>
  </div>;
}

function MessagePicker({ descriptions, controlPosition }: Settings) {
  const [selected, setSelected] = useState(['proofs']);
  const all = selected.length === messages.length ? true : selected.length ? 'mixed' : false;
  return <div className="example-panel">
    <ul className="example-rows" aria-label="Select messages">
      <li><ListTile mode="checkbox" title="All messages" controlPosition={controlPosition} value={all}
        onChange={value => setSelected(value ? messages.map(message => message.id) : [])} /></li>
      {messages.map(message => <li key={message.id}><ListTile mode="checkbox" title={message.from} controlPosition={controlPosition}
        description={descriptions ? message.subject : undefined} value={selected.includes(message.id)}
        onChange={value => setSelected(ids => value ? [...ids, message.id] : ids.filter(id => id !== message.id))} /></li>)}
    </ul>
    <output>{selected.length} selected</output>
  </div>;
}

function AccountDetails({ descriptions, actions }: Settings) {
  const [status, setStatus] = useState('Account details');
  const rows = [
    { title: 'Studio plan', description: 'Renews on 1 January', icon: <CreditCard size={17} />, action: 'Change plan' },
    { title: 'Storage', description: '4.2 GB of 15 GB used', icon: <Cloud size={17} />, action: 'Manage storage' },
    { title: 'Signed in as Dana Reyes', description: 'dana@studio.example', icon: <UserRound size={17} />, action: 'Sign out' },
  ];
  return <div className="example-panel">
    <ul className="example-rows" aria-label="Account">{rows.map(row => <li key={row.title}>
      <ListTile title={row.title} description={descriptions ? row.description : undefined} leading={row.icon}
        actions={actions && <Button label={row.action} variant="outline" onClick={() => setStatus(`${row.action} opened`)} />} />
    </li>)}</ul>
    <output>{status}</output>
  </div>;
}
