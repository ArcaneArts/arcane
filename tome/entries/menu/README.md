## Menu

Offer an item's actions from a visible More button and from context gestures, using one list of actions.

```tsx
import { ListTile, Menu, MenuTarget, type MenuActionGroup } from '@arcanearts/react';

const groups: MenuActionGroup[] = [
  { id: 'respond', actions: [{ id: 'reply', label: 'Reply', onSelect: reply }] },
  { id: 'file', actions: [{ id: 'delete', label: 'Delete', destructive: true, onSelect: askToDelete }] },
];

// A row: right-click or hold the row, or press its More button.
<MenuTarget label="Actions for Thursday proofs" groups={groups}>
  <ListTile mode="action" title="Mara Lin" onPress={open}
    actions={<Menu label="Actions for Thursday proofs" groups={groups} iconOnly icon={<Ellipsis size={18} />} />} />
</MenuTarget>
```

### Props

**`Menu`** renders the visible trigger.

| Prop | Default | Use |
| --- | --- | --- |
| `label` | required | Trigger and menu name, such as “Message actions”. |
| `groups` | required | `{ id, label?, actions }[]`. Each action has `id`, `label` and `onSelect`, plus optional `icon`, `disabled`, `destructive` and `shortcutKey`. |
| `icon`, `iconOnly`, `variant` | none, `false`, `quiet` | Same as `Button`. |
| `contextTarget` | none | Content that also opens the menu by context gesture, drawn as a focusable box beside the button. Use `MenuTarget` for a row instead. |

**`MenuTarget`** adds context gestures to any content. Pass the same `label` and `groups` as the trigger. `focusable` (default `false`) makes the area a tab stop; leave it off when the content already holds a focusable control.

### Behavior

- Right-click, touch and hold, Shift+F10 and the Context Menu key open the same actions in the same order as the button. A hold doesn't run the row's tap action or block scrolling.
- Arrow keys move through actions, typing jumps to a label, and Escape closes without selecting. Focus returns to the control that opened it.
- `shortcutKey` binds ⌘ or Ctrl with that key while focus is inside the menu's owner, outside text fields. It never registers a page-wide shortcut. Here, ⌘E or Ctrl+E archives.
- Disabled actions stay visible so people learn they exist.
- A destructive action should open `ConfirmDialog`. Outside press, Escape and swipe cancel it; only **Delete** confirms.

### Appearance and access

On phones and touch screens the actions grow to 44 px and a light wash covers the page: white at about 10% in light mode, black in dark. The panel blurs only what's behind it. Motion uses the shared ease-out and stops with reduced motion.

The menu uses Radix's menu primitives for focus, typeahead, collision handling and the touch hold. UI SDK's menu would duplicate that without changing what people get.
