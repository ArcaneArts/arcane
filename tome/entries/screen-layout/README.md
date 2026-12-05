## Screen Layout

Use `ScreenLayout` to keep a header or footer in reach while a single body scrolls. Give its parent a definite height.

```tsx
import { ScreenLayout } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<div style={{ height: '100dvh' }}>
  <ScreenLayout label="Production" header={<strong>Production</strong>} footer="End of schedule">
    <ol><li>Typesetting</li><li>Proofing</li></ol>
  </ScreenLayout>
</div>
```

- `label` names the body region; `children` provides its contents.
- `mode` defaults to `scroll`. Header and footer stay pinned while content scrolls behind them. In `fill`, the body takes the available space; provide your own overflow handling if its content is taller.
- `header`, `footer`, and `sidebar` are optional slots. The sidebar scrolls independently. Use real headings and label any icon-only actions.
- `background` is decorative. `foreground` sits over the screen and passes pointer events through except on its direct children.
- `tint` is `68` by default. The bars use `EdgeBlur` to sample the actual content; the tint only aids contrast.
- In `scroll` mode the body reserves the blur's 36 px feather below a header and above a footer, so content is sharp at rest and blurs only once it scrolls beneath a bar. Override it with the `--arc-screen-edge-reach` custom property if you change the blur.
- `paneRef` exposes the body region when a consumer needs to coordinate its scroll position.

Focus the scroll region and use the browser's scroll keys, or use the scrollbar, wheel, or touch. Top and bottom bars account for safe-area insets.

Replaces the layout behavior from legacy `lib/component/screen/{abstract_screen,fill_screen,sliver_screen}.dart` and the slots in `lib/component/view/bar.dart`. Compose the slots directly in JSX. Native overflow replaces slivers; Flutter lifecycle and context injection are not React APIs.

In scroll mode the pane tracks content above and below independently. At the start the header feather stays inside its bar. At the end the footer does the same. Resizing the pane or changing its content updates both edges.
