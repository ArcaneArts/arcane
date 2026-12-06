## Adaptive Navigation

Use `AdaptiveNavigation` to switch sections in a height-constrained region. The caller owns which section is active and what it renders.

```tsx
import { useState } from 'react';
import { AdaptiveNavigation } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

const items = [{ id: 'desk', label: 'Desk', icon: '▤' }, { id: 'press', label: 'Press', icon: '▣' }];

export function Studio() {
  const [activeId, setActiveId] = useState('desk');
  return <div style={{ height: '100dvh' }}>
    <AdaptiveNavigation title="Studio" items={items} activeId={activeId} onNavigate={setActiveId}>
      <h2>{items.find(item => item.id === activeId)?.label}</h2>
    </AdaptiveNavigation>
  </div>;
}
```

- `items` take a unique `id`, a `label`, an `icon`, and optional `activeIcon` and `disabled`. `activeId` marks the current section with `aria-current`; `onNavigate` receives the new ID.
- `wide` defaults to `sidebar`, with a collapse button. `rail` displays icons with accessible names; `drawer` opens a navigation dialog.
- `narrow` defaults to `tabs`, the bar at the bottom. Select `drawer` for many destinations. The switch happens when the component is at most `36rem` wide, not necessarily when the window is narrow.
- `label` defaults to `Sections`. `title` labels the scroll region and appears in the top bar. `actions`, `sidebarHeader`, and `sidebarFooter` are optional slots. `side` is `start` by default; set it to `end` to move the sidebar.
- `mode` and `tint` pass through to `ScreenLayout` and default to `scroll` and `68`.

Tab through the visible navigation, then use Enter or Space to select. Escape closes the drawer without switching sections and returns focus to its opener. The scroll bars use `EdgeBlur`; no second navigation is exposed to assistive technology at the same width.

Adapts legacy `lib/component/navigation/{bottom_navigation_bar,sidebar}.dart` and `lib/component/screen/navigation_screen.dart`. The web version leaves routing and retained section state to its caller instead of keeping every destination mounted in an `IndexedStack`.

### Editions with secondary pages

Pass sidebar items with a one-level `children` array to give a destination secondary pages. Use a unique ID for each page, and render the landing content for the root ID. In a narrow tab layout the menu opens the destination tree and the tabs belong to the active parent. For a complete example, open Edition House in Screens. Keep data that must survive navigation above the keyed content area.
