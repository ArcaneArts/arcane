import { useState } from 'react';
import { AdaptiveNavigation, ThreadView, type ThreadMessage } from '@arcanearts/react';
import { BookOpen, Printer } from 'lucide-react';

export type Settings = { readOnly: boolean; tiles: boolean };
const channels = [
  { id: 'proof', label: 'Cover proof', icon: <BookOpen size={18} />, first: 'The cover proof is on the light table.' },
  { id: 'press', label: 'Press room', icon: <Printer size={18} />, first: 'The first set of sheets has dried.' },
] as const;
const sender = { id: 'you', name: 'You' };

export default function Example({ readOnly, tiles }: Settings) {
  const [activeId, setActiveId] = useState<string>('proof');
  const [replies, setReplies] = useState<Record<string, ThreadMessage[]>>({});
  const channel = channels.find(item => item.id === activeId) ?? channels[0];
  const messages = [{ id: `${channel.id}-first`, sender: { id: 'jo', name: 'Jo' }, sentAt: new Date('2026-11-20T15:00:00Z'), body: channel.first },
    ...(replies[channel.id] ?? [])];
  return <div className="screen-specimen studio-chat-specimen">
    <AdaptiveNavigation title={channel.label} label="Studio channels" items={channels} activeId={channel.id} onNavigate={setActiveId} mode="fill">
      <ThreadView key={channel.id} label={`${channel.label} messages`} ownId={sender.id} variant={tiles ? 'tiles' : 'bubbles'} messages={messages}
        onSend={readOnly ? undefined : body => {
          setReplies(current => {
            const existing = current[channel.id] ?? [];
            return { ...current, [channel.id]: [...existing, { id: `${channel.id}-${existing.length}`, sender, sentAt: new Date(), body }] };
          });
        }} />
    </AdaptiveNavigation>
  </div>;
}
