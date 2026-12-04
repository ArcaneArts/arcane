## Expander

Use `Expander` to tuck supporting notes under a header without leaving the current view. Keep information needed to choose an action visible outside it. Import it from `@arcanearts/react`.

### API

- `title`, `children`: visible trigger label and disclosed content.
- `leading`: optional icon or other noninteractive decoration. Do not put another button inside the trigger.
- `defaultOpen`: uncontrolled initial state, `false` by default.
- `open`, `onOpenChange(open)`: controlled alternative. Provide both instead of `defaultOpen`. The uncontrolled form can also report changes.
- `disabled`: prevent toggling without changing the current open state.

### Interaction

Click the header, or focus it and press Space or Enter. The trigger reports its expanded state. Closed content is not in the tab order. Reduced motion removes the opening animation.

### Port notes

Adapted from `lib/component/view/expander.dart` on `legacy`. Controlled React state replaces `ExpanderController`; the disclosure uses the Radix Collapsible primitive used by shadcn.
