## Section

Use `<Section title="Approved proofs" sticky glass>{proofs}</Section>` in a page or a scrolling region. `title` labels the section. `children` fills the body. Optional `description`, `leading`, and `actions` sit in the header.

`sticky` and `glass` both default to `false`. Enable `sticky` to pin the header to its nearest scrolling ancestor until the section ends. Enable `glass` to sample scroll content behind the header using Edge Blur. The blur is also present before pinning, but only samples what overlaps. Avoid putting an opaque fill or backdrop root between the header and the content.

Pass `disclosure={{ open, onOpenChange }}` to show a keyboard-operable disclosure button. The body stays mounted but is hidden while closed. Header actions remain independently focusable. Without `disclosure`, the body is always visible.

Replaces `GlassSection`, `BarSection` and `ExpansionBarSection` from `lib/component/layout/section.dart` with CSS sticky positioning and a controlled disclosure.
