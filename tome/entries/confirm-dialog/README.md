## Confirm Dialog

Pass `title`, `description`, `open`, `onOpenChange`, and `onConfirm`. Pass `returnFocus` (see Adaptive Dialog) when confirming removes the control that opened it. Use a button as `trigger`, or open it from another control. `placement` follows Adaptive Dialog. Set `destructive` to highlight the confirm action; it defaults to `false`. `confirmLabel` and `cancelLabel` default to Confirm and Cancel.

Pass `verification={{ text: 'DELETE' }}` to require a matching entry. Text is case-sensitive and preserves whitespace unless `ignoreCase: true` is present, which changes only letter case. An invalid submission leaves the dialog open and focuses the field. Verification text clears when the dialog closes.

Only submitting a valid confirmation invokes `onConfirm`. Outside press, Escape and handle swipe dismiss an ordinary confirmation. A verification dialog requires Cancel or Close. The dialog starts focus on the title rather than the destructive action and returns it to the opener.

Replaces `DialogConfirm`, `DialogConfirmText` and the delete icon button pattern in `lib/component/dialog/confirm.dart`, `lib/component/dialog/confirm_text.dart` and `lib/component/support/delete_icon_button.dart`. Use an icon-only Button as the trigger.
