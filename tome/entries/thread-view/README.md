## Thread View

Use `ThreadView` inside a parent with a definite height. Pass messages in chronological order. A thread with no `onSend` is read-only.

```tsx
import { ThreadView } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

const messages = [{ id: 'proof', sender: { id: 'm', name: 'Marina' }, sentAt: new Date(), body: 'Ready for proof.' }];
<div style={{ height: 360 }}><ThreadView label="Cover proof" messages={messages} /></div>
```

- `messages` contains stable IDs, sender IDs and names, optional decorative avatars, `Date` timestamps, and React content. `ownId` identifies your messages. `variant` defaults to `bubbles`; `tiles` displays a flat list.
- `groupMinutes` defaults to `5`. Adjacent messages from the same sender within that window share a byline. A new day always starts a new group.
- `loading` defaults to `false`; `empty` replaces the default empty message. `header` is optional. `formatTime` defaults to local time.
- `onSend` receives trimmed text and an abort signal. Append accepted messages to `messages` in your own store. Reject to show retry feedback and keep the draft. Unmounting signals cancellation; honor the signal in the caller.
- `maxLength` defaults to `2000`. `refocusOnSend` defaults to `true` and does not steal focus from another control. `messageActions` returns per-message action groups for `ActionMenu`.

Enter sends; Shift+Enter adds a line break. The composer ignores Enter while an input method is composing text. Messages added at the end follow the scroll only if you were already near the end or just sent a reply. The message log announces additions, and the composer announces send success or failure.

Adapts `lib/component/screen/chat_screen.dart` from legacy. React props and the caller’s data source replace `ChatProvider` streams. Browser scrolling and a pinned, blurred composer replace Flutter’s reverse sliver layout.
