# Build with UI SDK and `$ux`

Start with the nearest working example in the project's catalog. Reuse the public component if it fits. Read the installed SDK package's `docs/components/` reference only for a missing interaction. Don't replace an accessible component merely to change its styling.

| Task | Behavior to preserve | Presentation to reuse |
| --- | --- | --- |
| Switch destinations | One selection and one navigation callback across widths | Sidebar on wide screens; evenly spaced icon-over-label tabs at phone width, no resting pill |
| Offer item actions | One action list for the More button, keyboard, right-click and touch hold | Compact menu on desktop; roomier targets on phones. Blur the panel, not the page |
| Confirm removal | Outside tap, Escape and phone swipe cancel. Only Confirm removes | Fit the dialog to its contents on desktop; anchor the same flow at the bottom on phones |
| Filter a named collection | Native labeled search, one value-change handler for typing, clearing and SDK actions | Existing input tokens and focus ring; flat rows for text-first results |

Keep the state in one owner. Attach the SDK part to the element people actually operate, not an invisible duplicate. Style its selected, disabled and focus states with the project's existing tokens. Preserve native semantics when customizing the element. For a new screen, compose existing components before adding new primitives.

Verify the result by keyboard and at phone width. If a browser agent should operate it, also call its registered action and check that the visible screen changes through the same callback. Test refusal for actions outside the intended scope. A successful snapshot alone does not prove the interaction works.
