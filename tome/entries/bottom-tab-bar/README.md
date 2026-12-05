## Bottom Tab Bar

Switch between three to five top-level sections at phone width. Wider layouts show the same items in a `Sidebar`; `AdaptiveNavigation` switches between them by available width.

```tsx
import { useState } from 'react';
import { BottomTabBar, ScreenLayout } from '@arcanearts/react';

export function MailApp() {
  const [activeId, setActiveId] = useState('inbox');
  return <ScreenLayout label="Mail" footer={<BottomTabBar label="Mail folders" items={folders} activeId={activeId} onNavigate={setActiveId} />}>
    <FolderContents id={activeId} />
  </ScreenLayout>;
}
```

### Props

Takes the same navigation props as `Sidebar`: `items` (`{ id, label, icon, activeIcon?, disabled?, badge? }[]`), `activeId`, `onNavigate`, and `label` (default `Sections`). A `badge` sits on the icon and is read with the name.

### Behavior

- Tabs share the width evenly, with the icon centered above a visible label. The current tab emphasizes its icon and label without a background pill. Hover shows a soft fill, and press makes it one step brighter.
- Each tab is a native button with `aria-current="page"` on the current one. Keyboard focus has its own ring, separate from selection. Disabled tabs are skipped.
- Inside `ScreenLayout`'s `footer` the bar stays at the bottom, reserves the safe area, and blurs content that scrolls beneath it with a tapered edge. On its own it stays in document flow, as in this preview.

Keep the selection in one owner shared with your wide layout so resizing never changes the current section.
