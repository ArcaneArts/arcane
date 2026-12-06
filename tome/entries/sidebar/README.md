## Sidebar

Switch between a few top-level sections on wide screens. At phone width, show the same items in a `BottomTabBar`, or let `AdaptiveNavigation` choose by available width.

```tsx
import { useState } from 'react';
import { Sidebar, type SidebarItem } from '@arcanearts/react';

const folders: SidebarItem[] = [
  { id: 'inbox', label: 'Inbox', icon: <Inbox size={18} />, badge: 2,
    children: [{ id: 'starred', label: 'Starred', icon: <Star size={18} /> }] },
];

export function MailFolders() {
  const [activeId, setActiveId] = useState('inbox');
  return <Sidebar label="Mail folders" items={folders} activeId={activeId} onNavigate={setActiveId} />;
}
```

### Props

| Prop | Default | Use |
| --- | --- | --- |
| `items` | required | `{ id, label, icon, activeIcon?, disabled?, badge?, group? }[]`. `badge` is a short count read as part of the name, such as “Inbox, 2”. |
| `activeId`, `onNavigate` | required | The one selection you own. Update it and the displayed content together. |
| `label` | `Sections` | Names the navigation landmark. |
| `rail` | `false` | Icons only, with each label as the accessible name and tooltip. Badges move onto the icon. |
| `header`, `footer` | none | Optional slots, hidden in rail mode. Leave the footer empty unless people need it while navigating. |

### Behavior

- A parent opens its landing screen. Put only the secondary destinations in its optional `children` array. Their IDs must be unique across the navigation. Selecting a child keeps its parent expanded; returning to the parent restores its landing screen. Inactive branches become inert as soon as they start closing. Reduced motion switches immediately.
- Use `hrefFor(id)` in place of `onNavigate` for native links when the application already owns routing. Use `arc-screen-enter` on the content keyed by destination to blur and fade in the incoming view.
- Callback destinations are native buttons. Tab moves between them; Enter or Space selects. The current one has `aria-current="page"` and a soft fill; there are no dividers between the sidebar and the content.
- Consecutive items with the same optional group share a label in the expanded sidebar and drawer. The rail and bottom tabs retain the individual destinations.
- Disabled destinations are skipped by Tab.
- Keep the selection in one place. `Sidebar`, `BottomTabBar` and `AdaptiveNavigation` take the same `items`, `activeId` and `onNavigate`, so switching layouts never loses the current section.

The buttons stay native: this is navigation with `aria-current`, not a tab list, so UI SDK's Tabs would announce the wrong pattern.
