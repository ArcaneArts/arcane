## Parameter Field

Use `ParameterField` for a single editable setting. Stack fields in reading order. Tome's parameter panel uses this component, including the controls for its own specimen. Import it from `@arcanearts/react`.

### API

Every kind requires `label`, `value`, and `onChange(next)`. The parent owns the value. Choose the kind to match the data:

- `range`: numeric value, required `min` and `max`, optional `step` (native default: `1`). The current number is visible beside the label.
- `toggle`: boolean value and a checkbox with switch semantics.
- `text`: string value and a single-line text input.
- `select`: string value and `choices`, an ordered string array. Use a value present in the choices.

### Interaction

Each label points to a unique control. The slider and select support arrow keys, Space toggles the switch, and the text input retains native editing behavior. This is a new showcase primitive.
