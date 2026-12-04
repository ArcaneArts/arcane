## Floating Actions

Use one labeled trigger to reveal a compact group of commands such as New proof and New note. The caller positions the group in the page or panel.

- `label`: the trigger and group name. `icon` is optional.
- `actions`: each action supplies `id`, `label`, and `onPress`, with optional `icon` and `disabled`.
- `direction`: `up` (default) or `left` (toward inline start). Allow space in that direction.

Tab from the trigger into the open group. Selecting an action or pressing Escape closes it and restores focus. Moving focus elsewhere also dismisses it. Replaces the `Fab` and `FabGroup` widgets; use `ActionButton` for a single action.
