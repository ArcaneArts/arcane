## List Tile

Draw one flat, text-first row: a leading icon, a title, optional description, and at most one row action or boolean input. Use it when people scan by name, status or numbers. For artwork-first items, use `Card`.

```tsx
import { Button, ListTile } from '@arcanearts/react';

<ListTile mode="action" title="Mara Lin" description="Thursday proofs · The cover crop looks right…"
  emphasized={unread} current={openId === 'proofs'} onPress={() => open('proofs')}
  actions={<Button label="Star Thursday proofs" iconOnly icon={<Star size={16} />} aria-pressed={starred} onClick={toggleStar} />} />
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `title`, `description` | required, none | The text people scan. Add a description only when it helps tell rows apart or decide. |
| `leading`, `trailing` | none | Decorative icon or noninteractive text, such as a time. |
| `mode` | `plain` | `action` with `onPress` (button), `link` with `href` (navigation), `switch` with a boolean, or `checkbox` with a boolean or `'mixed'`. Inputs call `onChange` with the next boolean. |
| `actions` | none | Independent controls beside the row, such as a star toggle, a More menu or a Manage button. |
| `current` | `false` | Tints the open or selected row and sets `aria-current`. |
| `emphasized` | `false` | Bolder title, for unread or new items. |
| `popup` | none | `'dialog'` or `'menu'` on an action row that opens one. |
| `disabled` | `false` | Disables the row's action or input. |
| `controlPosition` | `trailing` | Puts a switch or checkbox at the start or end. |
| `appearance` | `plain` | `glass` blurs what's behind the row. Use only over imagery. |

### Behavior

- Rows have no dividers, borders or resting fill. Group them with spacing. Action and link rows show a subtle hover and press fill; plain rows don't.
- The row and each trailing control are separate tab stops. Pressing a trailing control never opens the row. Nest nothing interactive inside the row itself.
- When the row is narrower than about 20 rem, trailing controls wrap below the text instead of squeezing it.
- Space and Enter run an action row; Space toggles an input row. The whole label area toggles the native input.
- Use `link` for navigation and `action` for anything that stays on the page, such as opening a dialog.

### Composition

Put rows in a `ul` with an accessible name. Wrap a row in `MenuTarget` and add a `Menu` to `actions` to give it right-click and touch-and-hold actions; see the Inbox screen. Use a `checkbox` row with `'mixed'` for a select-all control, as in the checkbox mode here.
