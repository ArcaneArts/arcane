import { useState } from 'react';
import { ConfirmDialog, Menu, type MenuActionGroup, type MenuProps } from '@arcanearts/react';
import { Archive, Clock, Ellipsis, Mail, MailOpen, Reply, Star, Trash2 } from 'lucide-react';

export const variants = ['quiet', 'outline', 'solid'] as const satisfies readonly MenuProps['variant'][];
export type Settings = { context: boolean; iconOnly: boolean; variant: typeof variants[number] };

export default function Example({ context, iconOnly, variant }: Settings) {
  const [unread, setUnread] = useState(true);
  const [starred, setStarred] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [status, setStatus] = useState('In your inbox');
  const groups: MenuActionGroup[] = [
    { id: 'respond', actions: [
      { id: 'reply', label: 'Reply', icon: <Reply size={16} />, onSelect: () => setStatus('Replying to Mara Lin') },
      { id: 'read', label: unread ? 'Mark as read' : 'Mark as unread', icon: unread ? <MailOpen size={16} /> : <Mail size={16} />,
        onSelect: () => { setUnread(!unread); setStatus(unread ? 'Marked as read' : 'Marked as unread'); } },
      { id: 'star', label: starred ? 'Remove star' : 'Star', icon: <Star size={16} />,
        onSelect: () => { setStarred(!starred); setStatus(starred ? 'Star removed' : 'Starred'); } },
      { id: 'snooze', label: 'Snooze', icon: <Clock size={16} />, disabled: true, onSelect: () => setStatus('Snoozed') },
    ] },
    { id: 'file', actions: [
      { id: 'archive', label: 'Archive', icon: <Archive size={16} />, shortcutKey: 'e', onSelect: () => setStatus('Archived') },
      { id: 'delete', label: 'Delete', icon: <Trash2 size={16} />, destructive: true, onSelect: () => setConfirming(true) },
    ] },
  ];
  return <div className="example-panel">
    <Menu label="Message actions" icon={<Ellipsis size={18} />} iconOnly={iconOnly} variant={variant} groups={groups}
      contextTarget={context && <span className="message-preview" data-unread={unread || undefined}>
        <strong>Mara Lin{starred && <><Star size={13} fill="currentColor" aria-hidden="true" /><span className="sr-only">, starred</span></>}</strong>
        <span>Thursday proofs</span><small>The cover crop looks right…</small>
      </span>} />
    <ConfirmDialog open={confirming} onOpenChange={setConfirming} title="Delete this message?"
      description="“Thursday proofs” moves to Trash. This sample doesn’t delete anything real."
      confirmLabel="Delete" destructive onConfirm={() => setStatus('Deleted')} />
    <output>{status}</output>
  </div>;
}
