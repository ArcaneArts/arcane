## Toast Stack

Pass `notices` and `onDismiss`. Add an object with a unique `id`, `title`, and optional `description` to show a notice. Remove its ID when `onDismiss` fires. Notices announce without taking focus. Set `urgent` for a user-initiated action that should announce immediately. Use a dialog for an alert that requires a response.

`placement` defaults to `bottom`. `anchor` defaults to `viewport`; use `container` inside a positioned parent. `duration` defaults to 5000 ms. An individual notice can override it or pass `null` to stay until closed. A notice can hide its Close button and disable swipe and Escape with `dismissible: false`. Give non-dismissible notices a finite duration. Hovering over the stack or focusing a notice pauses expiry. Radix provides keyboard access to the stack through F8.

Ports `Toast`, `TextToast`, and toast placement from `lib/component/dialog/toast.dart`. The caller owns the stack, and the preview can show several notices at once so each can be dismissed independently.
