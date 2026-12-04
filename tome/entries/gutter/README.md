## Gutter

Wrap a section, article, or scroll area's contents in `Gutter` to inset them from the available inline edges. The padding responds to the containing block, so a narrow panel stays narrow even inside a wide desktop window.

### API

- `children`: content to inset.
- `enabled`: `true` by default. Set `false` for a full-bleed section; this also removes the width cap.
- `maxWidth`: CSS length or pixel number. Defaults to `72rem`.
- `--arc-gutter`: override the padding in CSS. Defaults to `clamp(12px, 5%, 48px)`.

There is no change to content semantics or focus. Ports `Gutter` and `SliverGutter` from `lib/component/layout/gutter.dart`. Use container queries to switch entire layouts rather than porting Flutter's viewport-specific `SwitchSize` widget verbatim.
