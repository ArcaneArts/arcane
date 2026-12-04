## Fancy Progress

Use `FancyProgress` for work that has started. Give it a fraction if the total is known; omit the fraction when only activity is known. Import it from `@arcanearts/react`.

### API

- `label`: required accessible name for the task, such as `Typesetting`.
- `value`: optional finite fraction from `0` to `1`; out-of-range numbers clamp to the endpoints. Zero means no work completed, not indeterminate.
- `thickness`: track height in pixels, default `6`.
- `spark`: small highlight at the leading edge, default `true`.

### Interaction

This indicator reports state and does not take focus. The playground converts its percentage slider to a fraction. The progressbar exposes a percentage when determinate and omits `aria-valuenow` when indeterminate. Reduced motion stops travel and interpolation; retain a visible task label for indeterminate work.

### Port notes

Adapted from `FancyProgressBar` in `lib/component/layout/fancy_progress.dart` on `legacy`. The CSS fill and highlight replace the Flutter custom painter; the web version does not duplicate its particle animation.
