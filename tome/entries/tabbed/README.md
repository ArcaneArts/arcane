## Tabbed

Place related panels behind a short tab list. Do not use tabs in place of page navigation.

- `label`: accessible name for the tab list.
- `items`: supply `id`, `label`, `children`, and optional `disabled` for each tab.
- `value` and `onChange` control the selection. For local state, use `defaultValue`, which defaults to the first available tab.
- `placement`: `top` (default) or `bottom`.
- `keepMounted`: `true` by default to preserve panel-local state while hidden.

Tab enters the active tab; arrows switch between enabled tabs. Hidden panels cannot be focused. Ports `Tabbed` and `FixedTabs` using the Radix tab pattern.
