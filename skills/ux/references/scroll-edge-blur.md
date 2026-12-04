# Scroll edge blur

## Place the filter where the content passes

- Put the effect in the positioned bar. Give the bar its own stacking order above the scrolling content, keep its fill transparent, and put the controls in front of the effect. The blur must not catch pointer input or clip focus rings.
- Cover the entire bar, including the safe area. Extend the effect down from a top bar and up from a bottom bar. Leave overflow visible on the bar so the feather can extend into content. The scroll area can still clip to its own bounds.
- Put a flyout's pinned edge inside its own scroll container so it samples the flyout's content. Keep masks, opacity, and filters off common ancestors when they would isolate the bar from the content it needs to sample. Apply the taper to the individual blur layers instead.
- Keep contrast tint on a separate layer. Pick the lightest theme-matched tint that keeps controls readable and fade it into the content. If a platform has no backdrop filter, prefer a readable theme fill to a fake blurred panel.

## Verify actual blur

Scroll a photo or a pattern with both broad shapes and fine stripes behind each bar. Broad shapes should remain visible behind the controls; fine stripes should lose definition. Just beyond the bar the stripes should gradually sharpen, and far away they should look unchanged. If broad and fine stripes fade by the same amount, the bar is tinting rather than blurring. If neither shows through, the fill is too opaque.

Repeat at both edges, in light and dark mode, and inside any nested scroll area. Check the platform's rendered window: a browser automation screenshot or webview snapshot can omit compositor effects that are visible on screen. A nonempty `backdrop-filter` in computed CSS does not prove that any pixels were blurred.
