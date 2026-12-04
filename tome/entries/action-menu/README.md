## Action Menu

Pass `label` and `groups`. Each group has an `id`, optional `label`, and `actions`. Each action has an `id`, `label`, and `onSelect`. Use `icon`, `disabled`, or `destructive` for presentation. Optional `shortcutKey` binds one key with Command or Control while focus is in this component, outside text fields. It does not register a browser-wide shortcut. Pick keys that do not conflict with platform shortcuts in your app.

The menu button accepts the Action Button `icon`, `iconOnly` and `variant` options. Without other settings it shows its text label in the quiet style. Add `contextTarget` to open the same actions by right-click, touch and hold, Shift+F10 or the Context Menu key. A visible button remains available without the gesture. Arrow keys move through menu actions. Escape dismisses without selecting. The panel blurs its immediate backdrop only.

Replaces `lib/component/dialog/menus.dart`, `lib/component/input/popup_menu.dart`, and the menu parts of `lib/util/shortcuts.dart` and `lib/component/support/shortcuts.dart`. Native pointer and keyboard events replace the generic wrappers in `lib/component/support/gesture.dart`. The example pairs a menu action with Confirm Dialog to show the `lib/component/support/delete_menu_button.dart` behavior.
