import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';
import { ActionMenu, type MenuActionGroup } from './ActionMenu';
import { ScreenLayout } from './ScreenLayout';

export type ThreadMessage = {
  id: string;
  sender: { id: string; name: string; avatar?: ReactNode };
  sentAt: Date;
  body: ReactNode;
};

export type ThreadViewProps = {
  label: string;
  messages: readonly ThreadMessage[];
  ownId?: string;
  variant?: 'bubbles' | 'tiles';
  groupMinutes?: number;
  loading?: boolean;
  empty?: ReactNode;
  header?: ReactNode;
  maxLength?: number;
  refocusOnSend?: boolean;
  formatTime?: (date: Date) => string;
  messageActions?: (message: ThreadMessage) => readonly MenuActionGroup[];
  onSend?: (message: string, signal: AbortSignal) => void | Promise<void>;
};

const timeFormat = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

export function ThreadView({ label, messages, ownId, variant = 'bubbles', groupMinutes = 5, loading = false,
  empty = 'No messages yet.', header, maxLength = 2000, refocusOnSend = true, formatTime = date => timeFormat.format(date),
  messageActions, onSend }: ThreadViewProps) {
  const pane = useRef<HTMLElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const follow = useRef(true);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const lastId = messages.at(-1)?.id;

  useEffect(() => () => request.current?.abort(), []);
  useLayoutEffect(() => {
    const element = pane.current;
    if (!element) return;
    const trackPosition = () => { follow.current = element.scrollHeight - element.clientHeight - element.scrollTop < 40; };
    element.addEventListener('scroll', trackPosition, { passive: true });
    return () => element.removeEventListener('scroll', trackPosition);
  }, []);
  useLayoutEffect(() => {
    if (follow.current && pane.current) pane.current.scrollTop = pane.current.scrollHeight;
  }, [lastId, messages.length, loading]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !onSend || request.current || loading) return;
    const form = event.currentTarget;
    const controller = new AbortController();
    request.current = controller;
    setStatus('sending');
    follow.current = true;
    try {
      await onSend(text, controller.signal);
      if (controller.signal.aborted) return;
      setDraft(current => current.trim() === text ? '' : current);
      setStatus('sent');
    } catch {
      if (!controller.signal.aborted) setStatus('error');
    } finally {
      request.current = null;
      if (!controller.signal.aborted && refocusOnSend &&
        (document.activeElement === document.body || form.contains(document.activeElement))) composer.current?.focus();
    }
  }

  return <ScreenLayout label={label} header={header} paneRef={pane} footer={onSend && <form className="arc-thread-composer" onSubmit={send}>
    <textarea ref={composer} className="arc-control" rows={2} aria-label="Message" placeholder="Write a message" maxLength={maxLength}
      value={draft} onChange={event => setDraft(event.currentTarget.value)} onKeyDown={event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
          event.preventDefault(); event.currentTarget.form?.requestSubmit();
        }
      }} />
    <ActionButton label={status === 'sending' ? 'Sending…' : 'Send'} type="submit" variant="solid"
      disabled={!draft.trim() || loading || status === 'sending'} />
    <p role="status" data-error={status === 'error' || undefined}>{status === 'error' ? 'Could not send. Try again.' : status === 'sent' ? 'Message sent.' : ''}</p>
  </form>}>
    <div role="log" aria-label="Messages" aria-busy={loading} className="arc-thread" data-variant={variant}>
      {loading ? <p role="status">Loading messages…</p> : messages.length === 0 ? empty : <ol>
        {messages.map((message, index) => {
          const previous = messages[index - 1];
          const own = message.sender.id === ownId;
          const gap = previous ? message.sentAt.getTime() - previous.sentAt.getTime() : Infinity;
          const grouped = previous?.sender.id === message.sender.id && gap >= 0 && gap <= groupMinutes * 60_000;
          const newDay = !previous || previous.sentAt.toDateString() !== message.sentAt.toDateString();
          const actions = messageActions?.(message);
          return <li key={message.id}>
            {newDay && <div className="arc-thread-date">{message.sentAt.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>}
            <article className="arc-thread-message" data-own={own} data-grouped={grouped && !newDay}>
              {(!grouped || newDay) && <header>
                {message.sender.avatar && <span aria-hidden="true">{message.sender.avatar}</span>}
                <strong>{message.sender.name}</strong> <time dateTime={message.sentAt.toISOString()}>{formatTime(message.sentAt)}</time>
              </header>}
              <div className="arc-thread-message-line"><div className="arc-thread-message-body">{message.body}</div>
                {actions && actions.length > 0 && <ActionMenu label={`Actions for ${message.sender.name}'s message`} iconOnly icon="⋯" groups={actions} />}
              </div>
            </article>
          </li>;
        })}
      </ol>}
    </div>
  </ScreenLayout>;
}
