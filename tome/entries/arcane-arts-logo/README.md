## Arcane Arts Logo

Use `<ArcaneArtsLogo />` for the original Arcane Arts mark. `size` sets the square dimensions in CSS pixels and defaults to `32`. Set `color` to a CSS color or `currentColor` to tint the mark. Omit it to keep the original palette.

The image name defaults to `Arcane Arts`. Pass `label=""` beside visible brand text to avoid announcing it twice. To make the mark a link, wrap it in an anchor with a destination and accessible name.

Ports `lib/component/view/logo.dart`. The SVG paths come from `svgArcaneArts` in ArcaneArts `common_svgs` 1.0.2. The inline SVG replaces Flutter's asset loader and tint filter.
