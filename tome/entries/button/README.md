## Button

Use a native button for a command. Give each screen region one primary action, and use the quieter styles for the rest.

```tsx
import { Button } from '@arcanearts/react';
import { Send } from 'lucide-react';

<Button label="Send reply" icon={<Send size={16} />} variant="solid" onClick={send} />
<Button label="Save draft" variant="outline" onClick={saveDraft} />
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `label` | required | Command text. Icon-only buttons use it as the accessible name and tooltip. |
| `icon` | none | Decorative glyph shown before the label. |
| `iconOnly` | `false` | Hide the visible text but keep the name. Use for familiar toolbar actions. |
| `variant` | `quiet` | `solid` for the primary action, `outline` or `quiet` for secondary actions, `inline` for a text-style command in running copy. |

Native button props pass through, including `disabled`, `ref`, `aria-pressed`, `aria-describedby`, `type` and `onClick`. The default `type` is `button`, so it never submits a form by accident.

### Behavior

- Space and Enter run the command. A disabled button can't be focused or pressed and has no hover feedback.
- When a button is unavailable for a reason the person can fix, show the reason next to it, as the offline note does here, and link it with `aria-describedby`.
- Use `aria-pressed` only for a toggle such as **Mark important**. A command that runs once never sets it.
- Touch layouts raise the target height to 44 px automatically.

### Composition

Put the primary action first in reading order. In dialogs, `ConfirmDialog` and `PromptDialog` already place a solid confirm button beside a quiet cancel button. For more than three related actions, use a `Menu`.

The button stays native rather than using UI SDK's Button: a plain click handler gains nothing from the SDK. Reach for the SDK Button only if you need its pending state for an async action.
