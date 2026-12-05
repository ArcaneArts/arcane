## Sidebar

Move between sections using a vertical list or compact icon rail. Import `Sidebar` from `@arcanearts/react`. See `Example.tsx` for a controlled mail-folder switcher.

Pass `items` (unique `id`, `label`, `icon`, optional `activeIcon` and `disabled`), the selected `activeId`, and `onNavigate(id)`. Update the selection and displayed content together. `label` names the navigation landmark and defaults to “Sections”.

Set `rail` (default `false`) to show just the icons. Optional `header` and `footer` slots are hidden in rail mode.

Tab to a destination and press Enter or Space. The active button exposes `aria-current="page"`; disabled destinations skip keyboard focus.
