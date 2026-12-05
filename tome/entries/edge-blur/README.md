## Edge Blur

Put `EdgeBlur` inside a positioned top or bottom bar when page content scrolls underneath it. The bar keeps the content visible at low detail; the blur tapers past the bar into sharp content.

### API

- `edge`: `top` feathers down. `bottom` feathers up.
- `tint`: the opacity of the theme background, from `0` to `100`. Defaults to `58`. Use the lowest value that keeps the foreground legible.
- `className`: optional layout utility, for example to hide a mobile tab bar's blur when it becomes a sidebar.

### Placement

Import `@arcanearts/react/styles.css`. Give the host a positioned stacking context, for example `position: sticky; top: 0; z-index: 1`. Keep its fill transparent, include any safe-area padding in the host, and leave overflow visible. Keep the content it should sample behind the bar in the same backdrop. For a flyout, place the bar inside the flyout's scroll container.

Arcane paints eight masked radii, finest first. At the strongest edge the radius reaches 16 px. Across the next 3 rem the masks let successively finer detail through. Tint has its own gradient. Tome clips the overhang at the start of a page and at the end of the phone tab bar’s scroll area. Scroll the sample while adjusting Tint and watch the lettering beneath the pinned label.

The effect is decorative, never captures input, and falls back to the theme background when backdrop filters are unsupported. Native headers rendered outside the webview are not affected. This is the web equivalent of Arcane's progressive blur helper, not a port of the Flutter shader.
