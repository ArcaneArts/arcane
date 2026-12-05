## Selector

Choose exactly one value. Pick the presentation by how many options there are and how much people need to compare them.

| Mode | Use when |
| --- | --- |
| `segmented` | Two to five short labels that change a view or setting right away, such as All and Unread. |
| `cards` | People need each option's description to decide, such as delivery speed and price. |
| `select` (default) | The list is long or the space is tight. |

```tsx
import { Selector } from '@arcanearts/react';

const [show, setShow] = useState<'all' | 'unread'>('all');
<Selector label="Show" mode="segmented" value={show} onChange={setShow}
  options={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }]} />
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `label` | required | Visible name of the group or field. |
| `options` | required | `{ value, label, description?, disabled? }[]` with stable string values. Descriptions show in `cards` mode only. |
| `value`, `onChange` | required | The controlled selection. The value must be one of the options. |
| `mode` | `select` | `segmented`, `cards` or `select`. |
| `disabled` | `false` | Disables the whole control. |
| `allowNone` | `false` | Accept `null` and add an unselected choice named by `emptyLabel` (default `None`). |
| `hideLabel` | `false` | Keep the label for screen readers and agents but don't draw it. Use it in a toolbar or header where the options explain themselves, such as All and Unread. |

### Behavior

- **Segmented** uses UI SDK's segmented control. It is a radio group with one tab stop: Tab lands on the chosen item, arrow keys move and choose, and disabled options are skipped. The indicator slides to the choice with the shared ease-out and jumps instantly with reduced motion.
- **Cards** are native radios inside a fieldset; the whole card is the label.
- **Select** is a native select, so phones use their own picker.
- Every mode calls `onChange` once with the chosen value. Typing, clicking and a browser agent's `setValue` all go through that callback, so you keep one state owner.

### Agents

In segmented mode, UI SDK registers the control with an agent bridge when the app creates one. An agent sees it by its label and its options, and `setValue` with an option's label or value changes it the way a click does. Tome allows this only for the example on screen; see the field guide.
