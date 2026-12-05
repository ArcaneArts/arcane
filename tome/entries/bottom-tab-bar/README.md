## Bottom Tab Bar

Switch sections with labeled tabs along the bottom of a screen. Import `BottomTabBar` from `@arcanearts/react`. See `Example.tsx` for a controlled mail-folder switcher.

Pass `items` (unique `id`, `label`, `icon`, optional `activeIcon` and `disabled`), the selected `activeId`, and `onNavigate(id)`. Update the selection and displayed content together. `label` names the navigation landmark and defaults to “Sections”.

Place the bar in the `footer` of `ScreenLayout` to keep it at the bottom with backdrop blur and safe-area spacing. On its own it stays in document flow. The active tab changes its text and icon emphasis without a selection pill.

Tab to a destination and press Enter or Space. The active button exposes `aria-current="page"`; disabled destinations skip keyboard focus.
