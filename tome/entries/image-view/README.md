## Image View

Use `ImageView` when you want an image to reserve its space before it loads.

```tsx
import { ImageView } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<ImageView src="/proof.webp" previewSrc="/proof-small.webp" alt="Blue cover proof" fit="contain" />
```

- `alt` describes meaningful content. Use an empty string for a decorative image. `src` may be absent while your data source resolves, and a source change resets loading state.
- `previewSrc` is a small, decorative image blurred behind the pending frame. Without it the theme surface shows.
- `fit` defaults to `cover`; it also accepts `contain`, `fill`, and `scale-down`. `position` defaults to `center` and takes an `object-position` value. `aspectRatio` defaults to `1.5`.
- `loading` defaults to `lazy`; select `eager` for a visible lead image. `fallback` defaults to “Image unavailable.” `hideOnError` defaults to `false` and removes the failed image when enabled.

The browser handles decoding and caching. Reduced-motion settings skip the reveal fade. The low-resolution preview is never announced as a second image.

Adapts legacy `lib/component/view/image.dart`, `lib/component/support/future_image_provider_builder.dart`, and `lib/util/appearance/unicorn.dart`. Pass a small image or resolve a decoded hash in your own loader; there is no Flutter provider cache or bundled hash sampler.
