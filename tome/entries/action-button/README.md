## Action Button

Use a native button for a command. An icon-only action needs the same descriptive `label` as a visible button.

- `label`: required command text. `icon` is an optional decorative glyph.
- `iconOnly`: hides visible text but keeps an accessible name. Defaults to `false`.
- `variant`: `quiet` (default), `outline`, `solid`, or `inline`.
- Native button props pass through, including `disabled`, `ref`, `aria-pressed`, `type`, and `onClick`. The default type is `button`.

Use Space or Enter to invoke the command. Use `aria-pressed` only for a toggle. This combines legacy `IconButton` and `UnderlineTextButton` using web button semantics.
