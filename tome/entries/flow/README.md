## Flow

Use `Flow` to arrange the same children as a vertical list, a row, a wrapping row, or overlapping layers. The children's reading and tab order do not change.

### API

- `children`: the items to place in source order.
- `mode`: `column` (default), `row`, `wrap`, or `stack`.
- `gap`: space between items in CSS pixels. Defaults to `8`. A stack shares one grid cell, so gap does not offset those layers.

Put interactive items in a stack only if they stay visible and reachable. Use `wrap` for labels and actions that must fit a narrow container. Ports `lib/component/layout/flow.dart`; `stack` also replaces `MaybeStack` when you switch arrangements explicitly.
