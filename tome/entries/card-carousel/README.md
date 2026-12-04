## Card Carousel

`CardCarousel` shows an ordered sequence of cards. Give each slide a stable `id` and React `content`; optionally supply decorative `artwork` behind the content.

```tsx
import { CardCarousel } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<CardCarousel label="Print proofs" slides={[{ id: 'cover', content: 'Cover' }, { id: 'binding', content: 'Binding' }]} />
```

- `label` names the carousel and `slides` provides its contents. Put meaningful artwork in `content`; the `artwork` slot is hidden from assistive technology.
- `parallax` defaults to `false`. When enabled, only `artwork` moves in response to scrolling. With reduced motion, the artwork stays still and buttons step without animating the scroll.
- `feather` defaults to `20` pixels. The mask hints at more cards only in directions where scrolling is available; `0` disables it.

Swipe or use the horizontal scrollbar. Focus Slides and use the arrow keys, Home, or End. The previous and next controls work without focusing the track. The current position is announced as it changes.

Adapts `lib/component/collection/card_carousel.dart` and `lib/util/parallax_flow_delegate.dart`. Native scroll snap replaces custom scroll physics. The feather masks the track rather than painting a fixed color over it.
