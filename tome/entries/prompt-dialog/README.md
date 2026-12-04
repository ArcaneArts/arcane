## Prompt Dialog

Pass `open`, `onOpenChange`, `title`, `description`, `fieldLabel`, and `onConfirm`. `onConfirm` receives the saved string. Pass a single button as `trigger` or open it programmatically. `placement` follows Adaptive Dialog. `initialValue` defaults to empty. Set `placeholder` and `maxLength` to constrain the field. The actions default to Save and Cancel; override them with `confirmLabel` and `cancelLabel`.

`kind` defaults to `text`. Use `textarea` for multiline text, `email` for browser email validation, or `password` for masked input. Empty values are rejected, and the result is trimmed except in password mode. Submit with Save or Enter in a single-line field. Enter adds a newline in a textarea. Use Cancel or Close to dismiss without saving. Outside clicks, Escape, and drag do not discard the draft.

Replaces text and email prompt launchers from `lib/component/dialog/text.dart` and `lib/component/dialog/email.dart`. The browser supplies the keyboard hint and validity feedback.
