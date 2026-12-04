# Card reveal mechanics

Use this pattern when a compact caption leaves more room for distinct artwork at rest and a short secondary detail is worth showing on interaction. If the detail belongs in every glance across the grid, show it at rest instead.

## Make room, then show the text

- Anchor the caption to the card's edge and keep its expansion inside the artwork frame. Grow the space for the detail to its natural height so the title, progress, and blur shift together. A fade by itself either leaves a blank slot at rest or makes the title jump when space appears.
- On the web, one option is to transition a grid track from `0fr` to `1fr` around a clipped inner wrapper that can shrink to zero. This fits the actual content without measuring it in JavaScript or guessing a maximum height. Keep the title's font size and line limit steady throughout.
- Open the space promptly with the project's short ease-out. Let the secondary text fade and rise a little after the space begins to open. Close without that delay so a pointer crossing the grid doesn't leave a trail of open captions. Keep any card lift or image zoom separate from this motion so they don't fight.
- Reveal on keyboard focus as well as hover. On touch, leave the detail visible when it earns the space, or make it available in the normal detail view without requiring a tap just to simulate hover. Keep extra controls out of the reveal. With reduced motion, change states without animation or delay.

Check a fast pointer pass across several cards and then tab through them. The title should move without jumping, neighboring cards should stay put, and the caption should remain readable over both bright and dark images.
