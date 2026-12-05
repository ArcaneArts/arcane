## List Tile

Use a single flat row for a title, optional description, and at most one action or boolean input.

- `title`, `description`, `leading`, `trailing`: text and optional noninteractive decoration.
- `mode`: `plain` (default), `action` with `onPress`, `switch` with a boolean, or `checkbox` with a boolean or `mixed`. Both inputs call `onChange` with the next boolean.
- `disabled`: applies to interactive rows.
- `appearance`: `plain` (default) or `glass`. Glass filters what is behind the tile.
- `controlPosition`: `trailing` (default) or `leading`.

The whole title area labels the native input. Space toggles it; Enter also works for the action row. Do not nest buttons or links inside a control tile. Combines the legacy tile, list tile, switch, checkbox, and glass tile variants.
