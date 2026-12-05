## Menu Target

Add context gestures to content that already has a visible More button. Right-click, touch and hold, Shift+F10 and the Context Menu key open the same actions as the button, in the same order.

```tsx
import { ListTile, Menu, MenuTarget, type MenuActionGroup } from '@arcanearts/react';

const groups: MenuActionGroup[] = [{ id: 'state', actions: [
  { id: 'archive', label: 'Archive', onSelect: () => archive(message.id) },
] }];
const label = `Actions for ${message.subject}`;

<MenuTarget label={label} groups={groups}>
  <ListTile mode="action" title={message.from} onPress={() => open(message.id)}
    actions={<Menu label={label} groups={groups} iconOnly icon={<Ellipsis size={18} />} />} />
</MenuTarget>
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `label` | required | Menu name. Match the More button's label so both read the same. |
| `groups` | required | The same `MenuActionGroup[]` you pass to `Menu`. Build it once per item. |
| `children` | required | The content that responds to context gestures, usually one row. |
| `focusable` | `false` | Makes the wrapper a tab stop. Leave it off when the content holds a button or link. |
| `className` | none | Extra class on the wrapper. It adds no styling of its own. |

### Behavior

- The wrapper listens for Shift+F10 and the Context Menu key from any focused control inside it, so keyboard users can open the menu from the row itself as well as from the More button.
- A touch hold opens the menu without running the row's tap action, and moving the finger cancels the hold so lists still scroll.
- When the menu closes, focus returns to the control that had it, or to the wrapper.
- `shortcutKey` actions also work while focus is inside the wrapper.
- On phones and touch screens the menu uses taller targets and a light page wash, the same as `Menu`.

Always keep a visible `Menu` button beside the content. Context gestures are a shortcut, not the only way in. Pair destructive actions with `ConfirmDialog`; only its confirm button acts.
