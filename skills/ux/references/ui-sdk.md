# Build with UI SDK and `$ux`

Start with the nearest working example in the project's catalog. Reuse the public component if it fits. Read the installed SDK package's `docs/components/` reference only for a missing interaction. Don't replace an accessible component merely to change its styling, and don't wrap a working native or Radix control just to say it uses the SDK.

| Task | Behavior to preserve | Presentation to reuse |
| --- | --- | --- |
| Switch destinations | One selection and one navigation callback across widths | Sidebar on wide screens; evenly spaced icon-over-label tabs at phone width, no resting pill |
| Offer item actions | One action list for the More button, keyboard, right-click and touch hold | Compact menu on desktop; roomier targets on phones. Blur the panel, not the page |
| Confirm removal | Outside tap, Escape and phone swipe cancel. Only Confirm removes | Fit the dialog to its contents on desktop; anchor the same flow at the bottom on phones |
| Filter a named collection | Native labeled search, one value-change handler for typing, clearing and SDK actions | Existing input tokens and focus ring; flat rows for text-first results |
| Switch a view filter, such as All and Unread | A radio group with one tab stop and arrow keys; the SDK segmented control provides it | A quiet track with a raised indicator; hide the visible label in a toolbar but keep its name |

Keep the state in one owner. Attach the SDK part to the element people actually operate, not an invisible duplicate. Style its selected, disabled and focus states with the project's existing tokens. Preserve native semantics when customizing the element. For a new screen, compose existing components before adding new primitives.

## Mixing SDK parts with other overlay libraries

Radix-style dismissable layers listen for Escape at the document in the capture phase and mark the event as handled, whether or not they close. SDK parts skip events that are already handled, so an SDK input's Escape-to-clear does nothing inside such a dialog. Mark the field so the dialog ignores that Escape while the field has text, and clear it through the SDK controller when the event arrives already handled. The change then still goes through the part's normal value-change callback.

## Letting browser agents operate the UI

Registering WebMCP tools lets an agent operate controls; it doesn't teach it how to design a screen. Decide the scope before registering:

- Allow only reversible changes, such as setting a field's text or choosing a filter. Leave presses, menus, dialogs and anything marked `data-agent-confirm` to the person.
- Check each step against the live page: the target must be inside the region the person is looking at, visible, and not in a hidden, inert or covered region. Don't infer permission from a route name or a flag that may be stale.
- Mark decorative copies, such as gallery thumbnails that render real components, with `data-agent-hidden`.

Verify the result by keyboard and at phone width. If a browser agent should operate it, also call its registered action and check that the visible screen changes through the same callback a person's input uses. Test that actions outside the intended scope, in hidden views and behind open dialogs are refused, and that the UI works with no agent host at all. A successful snapshot alone does not prove the interaction works.
