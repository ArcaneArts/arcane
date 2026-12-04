## Studio Chat

`AdaptiveNavigation` chooses a channel and `ThreadView` renders its messages. The screen keeps replies in React state keyed by channel ID. Switching channels keeps sent messages but clears the unsent draft. Reset restores both channels to their original messages.

Try sending in Cover proof, opening Press room, then returning to Cover proof. At phone widths, switch channels from the bottom bar. Use the read-only parameter to remove the composer and the message tiles parameter to change the presentation.

The demo runs locally; it does not send network requests. To connect it to a service, replace the local replies store with your own data source and pass the send operation to `ThreadView`.

This screen demonstrates the navigation, grouping, and composer behavior of legacy `lib/component/screen/chat_screen.dart` without depending on Flutter’s `ChatProvider`.
