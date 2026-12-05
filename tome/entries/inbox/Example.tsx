import { enterGroup } from '@arcanearts/react/motion';
import { useRef, useState } from 'react';
import {
  AdaptiveDialog, AdaptiveNavigation, Button, ConfirmDialog, EmptyState, ListTile, Menu, MenuTarget, SearchField, Selector,
  type MenuAction, type MenuActionGroup, type NavigationItem,
} from '@arcanearts/react';
import { Archive, ArchiveRestore, Ellipsis, Inbox as InboxIcon, Mail, MailOpen, SearchX, Star, Trash2 } from 'lucide-react';

export const narrowModes = ['tabs', 'drawer'] as const;
export type Settings = { previews: boolean; counts: boolean; emptyInbox: boolean; narrow: typeof narrowModes[number] };

type Place = 'inbox' | 'archive' | 'trash';
type FolderId = Place | 'starred';
type Show = 'all' | 'unread';
type Message = { id: string; from: string; subject: string; body: string; time: string; place: Place; unread: boolean; starred: boolean };

const sample: Message[] = [
  { id: 'proofs', from: 'Mara Lin', subject: 'Thursday proofs', time: '9:41', place: 'inbox', unread: true, starred: false,
    body: 'The cover crop looks right. I’ll send the final files after the colour pass, probably by noon.' },
  { id: 'booking', from: 'Theo Park', subject: 'Studio booking', time: '8:15', place: 'inbox', unread: true, starred: false,
    body: 'Can we move the shoot to Friday? The north light is better in the afternoon.' },
  { id: 'invoice', from: 'Northside Print', subject: 'Invoice 2041', time: 'Yesterday', place: 'inbox', unread: false, starred: true,
    body: 'Payment of $1,240 for the autumn run is due on 12 December.' },
  { id: 'edits', from: 'Ada Okafor', subject: 'Copy edits for chapter 3', time: 'Yesterday', place: 'inbox', unread: false, starred: false,
    body: 'I tightened the introduction and flagged two captions that run long.' },
  { id: 'planning', from: 'Team calendar', subject: 'Weekly planning moved', time: 'Mon', place: 'archive', unread: false, starred: false,
    body: 'Planning moves to Tuesday at 10:00 for the rest of the month.' },
  { id: 'covers', from: 'Mara Lin', subject: 'Cover directions', time: '28 Nov', place: 'archive', unread: false, starred: true,
    body: 'Three directions are attached. I lean toward the second one.' },
  { id: 'sale', from: 'Paper & Co.', subject: 'Winter sale ends Sunday', time: '26 Nov', place: 'trash', unread: false, starred: false,
    body: 'Save 20% on cotton stock until Sunday.' },
];

const folders = [
  { id: 'inbox', label: 'Inbox', icon: <InboxIcon size={18} />, empty: ['Inbox zero', 'New messages appear here.'] },
  { id: 'starred', label: 'Starred', icon: <Star size={18} />, empty: ['No starred messages', 'Star a message to keep it here.'] },
  { id: 'archive', label: 'Archive', icon: <Archive size={18} />, empty: ['Nothing archived', 'Archived messages appear here.'] },
  { id: 'trash', label: 'Trash', icon: <Trash2 size={18} />, empty: ['Trash is empty', 'Deleted messages appear here.'] },
] as const satisfies readonly (NavigationItem & { id: FolderId; empty: readonly [string, string] })[];

const showOptions = [{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }] as const;
const inFolder = (message: Message, folder: FolderId) => folder === 'starred' ? message.starred && message.place !== 'trash' : message.place === folder;

export default function Example(settings: Settings) {
  // Starting data is a parameter, so changing it starts the screen over.
  return <InboxScreen key={settings.emptyInbox ? 'empty' : 'sample'} {...settings} />;
}

function InboxScreen({ previews, counts, emptyInbox, narrow }: Settings) {
  const [messages, setMessages] = useState(() => emptyInbox ? sample.filter(message => message.place !== 'inbox') : sample);
  const [folder, setFolder] = useState<FolderId>('inbox');
  const [query, setQuery] = useState('');
  const [show, setShow] = useState<Show>('all');
  const [openId, setOpenId] = useState<string>();
  const [deleting, setDeleting] = useState<Message>();
  const [notice, setNotice] = useState('');
  const summary = useRef<HTMLParagraphElement>(null);
  const lastOpen = useRef<Message>(undefined);

  const current = folders.find(item => item.id === folder) ?? folders[0];
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const inView = messages.filter(message => inFolder(message, folder));
  const visible = inView.filter(message => (show === 'all' || message.unread) &&
    terms.every(term => `${message.from} ${message.subject} ${message.body}`.toLowerCase().includes(term)));
  const open = messages.find(message => message.id === openId);
  if (open) lastOpen.current = open;
  const shown = open ?? lastOpen.current;
  const unread = messages.filter(message => message.place === 'inbox' && message.unread).length;
  const items: NavigationItem[] = folders.map(({ id, label, icon }) =>
    ({ id, label, icon, badge: counts && id === 'inbox' && unread ? unread : undefined }));

  const update = (id: string, change: Partial<Message>) => setMessages(list => list.map(message => message.id === id ? { ...message, ...change } : message));
  function file(message: Message, place: Place, done: string) {
    update(message.id, { place });
    setOpenId(undefined);
    setNotice(`${message.subject} ${done}`);
  }

  /** One list of actions for the row's More button, its context menu and the open message. */
  function actionsFor(message: Message): MenuActionGroup[] {
    const filing: MenuAction = message.place === 'inbox'
      ? { id: 'archive', label: 'Archive', icon: <Archive size={16} />, shortcutKey: 'e', onSelect: () => file(message, 'archive', 'archived') }
      : { id: 'restore', label: 'Move to Inbox', icon: <ArchiveRestore size={16} />, onSelect: () => file(message, 'inbox', 'moved to Inbox') };
    return [
      { id: 'state', actions: [
        { id: 'read', label: message.unread ? 'Mark as read' : 'Mark as unread', icon: message.unread ? <MailOpen size={16} /> : <Mail size={16} />,
          onSelect: () => { update(message.id, { unread: !message.unread }); setOpenId(undefined); } },
        { id: 'star', label: message.starred ? 'Remove star' : 'Star', icon: <Star size={16} />, onSelect: () => update(message.id, { starred: !message.starred }) },
      ] },
      { id: 'file', actions: [filing, message.place === 'trash'
        ? { id: 'delete', label: 'Delete forever', icon: <Trash2 size={16} />, destructive: true, onSelect: () => setDeleting(message) }
        : { id: 'delete', label: 'Move to Trash', icon: <Trash2 size={16} />, onSelect: () => file(message, 'trash', 'moved to Trash') }] },
    ];
  }

  const empty = inView.length === 0
    ? <EmptyState icon={current.icon} title={current.empty[0]} description={current.empty[1]} />
    : terms.length
      ? <EmptyState icon={<SearchX size={20} />} title={`No messages match “${query.trim()}”`} description={`Nothing in ${current.label} matches that search.`}
        action={<Button label="Clear search" variant="outline" onClick={() => setQuery('')} />} />
      : <EmptyState icon={<MailOpen size={20} />} title={`No unread messages in ${current.label}`} description="You’re all caught up."
        action={<Button label="Show all" variant="outline" onClick={() => setShow('all')} />} />;

  return <div className="inbox-screen">
    <AdaptiveNavigation title={current.label} label="Mail folders" items={items} activeId={folder} narrow={narrow}
      actions={<Selector<Show> label="Show" hideLabel mode="segmented" options={showOptions} value={show} onChange={setShow} />}
      onNavigate={id => { const next = folders.find(item => item.id === id); if (next) { setFolder(next.id); setQuery(''); } }}>
      <div className="inbox-content">
        <SearchField label="Search mail" placeholder={`Search ${current.label}`} value={query} onChange={setQuery} />
        <p className="inbox-summary" ref={summary} tabIndex={-1}>
          {inView.length === 1 ? '1 message' : `${inView.length} messages`}{show === 'unread' || terms.length ? ` · ${visible.length} shown` : ''}
        </p>
        {visible.length ? <ul key={folder} ref={enterGroup} data-searching={terms.length ? '' : undefined} className="example-rows inbox-list" aria-label={`${current.label} messages`}>{visible.map(message => {
          const groups = actionsFor(message);
          const label = `Actions for ${message.subject}`;
          return <li key={message.id}><MenuTarget label={label} groups={groups}>
            <ListTile mode="action" popup="dialog" title={message.from} trailing={<span className="inbox-time">{message.time}</span>}
              description={previews ? `${message.subject} · ${message.body}` : message.subject}
              emphasized={message.unread} current={message.id === openId}
              onPress={() => { setOpenId(message.id); update(message.id, { unread: false }); }}
              actions={<>
                <Button label={`Star ${message.subject}`} iconOnly aria-pressed={message.starred}
                  icon={<Star size={16} fill={message.starred ? 'currentColor' : 'none'} />} onClick={() => update(message.id, { starred: !message.starred })} />
                <Menu label={label} groups={groups} iconOnly icon={<Ellipsis size={18} />} />
              </>} />
          </MenuTarget></li>;
        })}</ul> : empty}
        <p className="inbox-notice" role="status">{notice}</p>
      </div>
    </AdaptiveNavigation>

    <AdaptiveDialog open={Boolean(open)} onOpenChange={next => { if (!next) setOpenId(undefined); }} returnFocus={summary}
      title={shown?.subject ?? ''} description={shown ? `From ${shown.from} · ${shown.time}` : ''}
      footer={shown && <div className="inbox-detail-actions">{actionsFor(shown).flatMap(group => group.actions).map(action =>
        <Button key={action.id} label={action.label} icon={action.icon} variant={action.id === 'archive' || action.id === 'restore' ? 'solid' : 'quiet'}
          onClick={action.onSelect} />)}</div>}>
      <p className="inbox-detail-body">{shown?.body}</p>
    </AdaptiveDialog>

    <ConfirmDialog open={Boolean(deleting)} onOpenChange={next => { if (!next) setDeleting(undefined); }} returnFocus={summary}
      title="Delete this message forever?" description={`“${deleting?.subject ?? ''}” will be removed from Trash. This sample has no real mail.`}
      confirmLabel="Delete forever" destructive onConfirm={() => {
        if (!deleting) return;
        setMessages(list => list.filter(message => message.id !== deleting.id));
        setOpenId(undefined);
        setNotice(`${deleting.subject} deleted forever`);
      }} />
  </div>;
}
