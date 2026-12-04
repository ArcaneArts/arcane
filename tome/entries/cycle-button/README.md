## Cycle Button

Use `CycleButton` when the choices are short, ordered, and safe to change immediately. For a long list, use a select instead. Import it from `@arcanearts/react`.

### API

- `values`: a nonempty tuple of distinct strings, in cycling order.
- `value`, `onValueChange(next)`: the parent owns the current value. Pass one of the tuple entries. A press requests the next entry; the last wraps to the first.
- `label`: the purpose of the button, such as `View`. Its accessible name also includes the current and next choices.
- `renderValue(value)`: optional content for the current choice. Without it, the button displays the string.
- `variant`: `soft` (default), `solid`, or `outline`. `disabled` defaults to `false`.

### Interaction

Click, tap, Space, and Enter all advance once. A disabled button cannot change the value. In the example, switch between Grid, List, and Gallery to rearrange the same three assets. Tome's theme switcher uses the same component.

### Port notes

Adapted from `lib/component/input/cycle_button.dart` on the `legacy` branch. The ordered cycle, wraparound, builder, and change callback carry over. React callers own the current value instead of providing Flutter's `initialValue`.
