import { useState } from 'react';
import { ThreadView, type ThreadMessage } from '@arcanearts/react';

export const variants = ['bubbles', 'tiles'] as const;
export const states = ['conversation', 'empty', 'loading', 'send failure'] as const;
export type Settings = { variant: typeof variants[number]; state: typeof states[number]; groupMinutes: number; maxLength: number };
const marina = { id: 'marina', name: 'Marina', avatar: 'M' };
const you = { id: 'you', name: 'You' };
const seed = [
  { id: 'first', sender: marina, sentAt: new Date('2026-11-20T15:40:00Z'), body: 'The blue plate is ready for proof.' },
  { id: 'second', sender: marina, sentAt: new Date('2026-11-20T15:42:00Z'), body: 'Check the registration marks first.' },
  { id: 'third', sender: you, sentAt: new Date('2026-11-20T15:45:00Z'), body: 'I’ll bring it to the light table.' },
] satisfies ThreadMessage[];

export default function Example({ variant, state, groupMinutes, maxLength }: Settings) {
  const [posted, setPosted] = useState<ThreadMessage[]>([]);
  const [marked, setMarked] = useState<string[]>([]);
  const messages = [...(state === 'empty' ? [] : seed), ...posted];
  return <div className="screen-specimen thread-specimen">
    <ThreadView label="Cover proof thread" ownId={you.id} messages={messages} variant={variant} groupMinutes={groupMinutes}
      maxLength={maxLength} loading={state === 'loading'} header={<strong className="screen-specimen-bar">Cover proof</strong>}
      messageActions={message => [{ id: 'review', actions: [{ id: 'mark',
        label: marked.includes(message.id) ? 'Unmark as reviewed' : 'Mark as reviewed',
        onSelect: () => setMarked(current => current.includes(message.id) ? current.filter(id => id !== message.id) : [...current, message.id]) }] }]}
      onSend={async (body, signal) => {
        await new Promise<void>(resolve => setTimeout(resolve, 250));
        if (signal.aborted) return;
        if (state === 'send failure') throw new Error('Sample delivery failed');
        setPosted(current => [...current, { id: `sent-${current.length}`, sender: you, sentAt: new Date(), body }]);
      }} />
  </div>;
}
