## Button Panel

Use `ButtonPanel` for a small group of labeled actions that can wrap when space runs out. It does not submit a surrounding form.

### API

- `label`: accessible name for the group.
- `actions`: ordered list with a stable `id`, visible `label`, and `onPress`. `icon` and `disabled` are optional.
- `compact`: `false` by default. Compacts pointer targets without shrinking coarse-pointer targets.

Each action is a native button. Use Tab to move between actions, then Space or Enter to invoke one. Ports `ButtonPanel` and `PanelButton` from `lib/component/layout/button_panel.dart`.
