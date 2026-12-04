## Selector

Choose one option. Use a select box for a compact list or cards when the differences between choices need more room.

### API

- `label`: accessible group or field label.
- `options`: stable string `value` and `label` per option, with optional `description` for cards and `disabled` for either mode.
- `value` and `onChange`: controlled selection. Include the selected value in `options`.
- `mode`: `select` (default) or `cards`.
- `disabled`: defaults to `false`.
- `allowNone`: defaults to `false`. Set to `true` to accept `null` and add an unselected option. `emptyLabel` defaults to `None`.

Both modes use native keyboard and screen-reader behavior. Card labels toggle their real radio inputs. Replaces the Flutter `Selector` popup and `RadioCards` with a browser-managed picker and an inline radio group.
