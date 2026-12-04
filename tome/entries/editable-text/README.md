## Editable Text

Let someone edit a title or short note in place. Uncommitted text stays in the editor until Save.

### API

- `label`: describes the editable value to assistive technology.
- `value` and `onChange`: controlled text and its save callback.
- `placeholder`: text shown when empty, default `Add text`.
- `multiline`: enable a textarea. Defaults to `false`.
- `readOnly`: display text without an edit button. Defaults to `false`.

The edit button focuses and selects the draft. Enter saves a single line; Escape discards a draft. In a textarea, Enter inserts a line break and the Save button commits it. Save and Cancel restore focus. When integrating into a modal that dismisses on Escape in the capture phase, let descendants marked `data-arc-escape-local` handle Escape first. Ports `MutableText` from `lib/component/input/mutable_text.dart`.
