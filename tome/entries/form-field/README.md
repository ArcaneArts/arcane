## Form Field

Use a labeled single-column field with a description and an optional validation message. Use `Selector` for an enum or radio-card field.

### API

- `label`: required. `name` is optional and is used by native form submission.
- `kind`: `text`, `textarea`, `date`, `time`, `color`, `checkbox`, or `switch`.
- `value` and `onChange`: strings for text and native pickers; booleans for checkbox and switch.
- `description`, `error`, `disabled`, `required`: optional. `error` describes an invalid value; the caller determines when it applies.
- `placeholder`: optional string-input hint, not a substitute for a label.

The input is explicitly labeled; helper text and error text are exposed in its accessible description. Browser and OS pickers can look different. Ports the legacy field wrappers and handwritten input variants without a Flutter-style controller or provider.
