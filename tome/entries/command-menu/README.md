## Command Menu

Pass `title`, `description`, `open`, `onOpenChange`, `items`, and `onSelect`. Each item has a unique `id`, a `label`, optional `keywords`, and optional `disabled`. `onSelect` receives the chosen ID. Pass an optional `trigger` button, or wire your application's own shortcut to set `open` to true. The component does not reserve a global key combination.

The search field takes initial focus. `searchLabel` defaults to `Search commands` and `initialQuery` defaults to an empty string. Search matches each word against the label and keywords, ignoring case. Up and Down cycle through enabled matches. Enter runs the current command. Pointer users can select an enabled result. Escape closes without running a command. The initial query resets on reopen.

Ports `DialogCommand` from `lib/component/dialog/command.dart`. Separating action IDs, labels, and keywords lets you change what a command displays without changing its identity.
