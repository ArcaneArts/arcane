## Card

Group related content in a named article. Leave rows flat when their only distinguishing feature is a short label.

- `title`: required; names the article. `description` is optional.
- `leading` and `trailing`: optional header content, such as an icon and a single named action.
- `children`: optional body.
- `variant`: `soft` (default), `outline`, or `dashed`.

Only controls inside the card enter the tab order. Use a real link for navigation or a button for a command rather than adding a click handler to the article. Combines the legacy `Card` and `CardSection` layouts.
