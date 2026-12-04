## Refresh Region

Place `RefreshRegion` around content that can reload from the top, page from the bottom, or both.

```tsx
import { RefreshRegion } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<RefreshRegion label="Archive" onRefresh={signal => reload(signal)}
  onLoadMore={signal => nextPage(signal)} hasMore={cursor != null}>
  {results}
</RefreshRegion>
```

- `label` names the region; `children` is your current content. The component does not own data, cursors, or scrolling.
- Provide `onRefresh`, `onLoadMore`, or both. Each receives an `AbortSignal`, which aborts on unmount. Reject to display retry feedback. A pending call blocks both actions until it settles.
- `refreshLabel` and `loadMoreLabel` default to “Refresh” and “Load more.” `hasMore` defaults to `true`; set it to `false` to indicate the end.

Activate a control with touch, click, Enter, or Space. It keeps focus while loading and announces status. The same control retries a failed operation.

Replaces legacy `lib/component/support/refresher.dart`. Explicit controls replace edge-pull gestures, avoiding conflicts with browser overscroll, nested scroll areas, and keyboard navigation.
