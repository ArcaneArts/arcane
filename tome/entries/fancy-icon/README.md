## Fancy Icon

Place a glyph on a softly tinted tile. Use it next to a feature name or in the icon slot of an empty state. It is not a button.

### API

- `icon`: the SVG or other noninteractive glyph.
- `size`: glyph size in CSS pixels, default `20`. The tile adds 10px on each edge.
- `tone`: `neutral` (default) or `accent`.
- `label`: optional accessible name. Skip it when nearby text already explains the icon.

Ports `lib/component/layout/fancy_icon.dart` with theme tones in place of arbitrary per-icon colors.
