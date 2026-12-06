---
name: ux
description: Use for any task that designs, builds, or changes a UI, including prototypes and small UI edits. Apply early to fill gaps in layout, navigation, styling, motion, forms, and interactions. Follow explicit requirements and existing project rules first.
---

# $ux

Consult this skill before choosing UI components or layouts, even for a quick prototype or when the stack is already specified. Apply these defaults only where no requirement or project convention answers the question. Stock component styling doesn't fill those gaps by itself. Keep the existing design system and tech stack. Don't restyle unrelated screens or migrate an app to apply this skill. Choose breakpoints, colors, and timings that fit the work instead of asking the user to pick values.

## Start with the user's task

- Ask what someone came to this screen to see or do. Give that task most of the space. Open a short secondary workflow from an action where it makes sense instead of leaving its form on the page in a card. Keep a form inline or on its own screen when completing it is the main task.
- Use the header to identify the current view or object and put key actions within reach. If the object's title is editable, use the editable title as the heading instead of stacking an extra toolbar for secondary metadata above it. Keep the layout aligned with the content. Don't add a row just to fill it.
- Leave the sidebar footer empty by default. Use it only for a control or information people need while navigating. Don't fill it with static badges, status dots, or implementation details. Put useful secondary metadata with the content it describes, such as in a content footer. If a limitation affects a user's decision, explain it at that point rather than pinning a reminder to the shell. Cut repeated headings and obvious instructions. Use `$unslop` for UI copy.

- In a component catalog, lead with controls people reach for by name. Keep specialty effects searchable without making them the starting point. Give previews a plain stage; add sample content behind a component only when it demonstrates behavior such as backdrop blur. Hovering the stage should not change the specimen.

For a screen with filters, record details and attachments, keep the query and selection in the collection so returning from a detail restores the user’s place. The [review queue recipe](references/review-queue.md) covers component choices, recovery and the Arcane external starter.

## Stack and visual style

When building with shadcn's UI SDK, follow [the behavior recipe](references/ui-sdk.md). Use SDK parts for interaction and project components and tokens for appearance. Registering browser tools lets agents operate controls; it does not teach them how to design a screen.

- When the stack is open, use React and shadcn. Use `$reactbits` for React Bits integration and as the reference for cards and motion. Adapt components to the app instead of copying demo styling wholesale. Assume `$reactbits` and `$unslop` are available.
- Support Light, Dark, and System. Default to System and follow live system theme changes while it is selected.
- Keep the overall UI mostly monochrome. In dark mode, use a neutral near-black or deep charcoal canvas, soft tonal contrast, and readable text. Any accent hue is fine. Save most of it for primary actions and selected states.
- Make the app shell one continuous surface. Use the same fill across the sidebar, its header and footer, and the main content header, body, and footer. A bar that intentionally blurs content behind it should still blend into that shell. Don't add divider lines, outlines, or a separate panel tint to mark these boundaries. This includes the sidebar-content seam, nav-to-list break, sidebar footer, and lines under headers or above footers. Use whitespace, alignment, and typography to group content. A selected row or button can still have its own fill.
- Give the page generous outer gutters and clear space between the heading and content. Align the title and content to the same edge.
- Use surface cards for a distinct block that benefits from grouping, such as a summary, widget, or form section. Don't use them to frame the shell or box each row. Keep them light: use a subtly shaded fill and, if needed, a faint outline, or blur content that intentionally shows through. Skip heavy shadows and nested cards.
- Set corner rounding through a shared default with small local adjustments. Leave room around important information. Prefer a chart or other visual when it makes a pattern or comparison easier to see.

### Choose rows or cards by what people scan

- If people scan by name, status, or numbers, use flat list tiles. Draw them directly on the containing surface without dividers, per-row borders, resting fills, or a card around each item. Group with spacing and aligned leading, text, and trailing slots. An icon or small thumbnail can help identify an item without turning it into an artwork card. Add secondary text only if it helps distinguish items or informs an action.
- Reuse the project's shared list and row components, or define the pattern once if it's missing. Use subtle hover and press fills only where the row itself is actionable, a visible keyboard focus state, and a distinct tint for the current item. Use link semantics for navigation and button semantics for actions. Keep trailing controls independently focusable and operable without also triggering the row. At narrow widths, wrap those controls below the text rather than hiding them or squeezing the label.
- If people recognize items by their imagery, use artwork-first cards. Let the art fill its frame edge to edge with no inner padding or extra box. Pick a consistent aspect ratio for the set and use a matching placeholder when artwork is missing. Use a rail for one section among several or a grid when browsing the collection is the main task. A screen can use both cards and rows when people scan each group differently.

- Choose the presentation again when the task changes. A visual catalog can open in a preview grid and offer flat rows for people who know the name. Keep the chosen layout when searching or filtering. Both views should open the same item and return to the same results. In a component playground, leave the area around the working example clear unless a boundary explains its size, clipping, or scroll behavior.

### Put text where people look to identify the item

- When distinct artwork does most of the work, favor a compact caption over the full-bleed image. Put progressive blur behind the text and taper it into sharp art. Darken or lighten the caption area to suit the theme and keep the text legible without turning it into a separate band.
- When people rely as much on the words as the artwork, give the text its own unboxed space below the image. This also helps when an overlay would cover meaningful art or when people need to compare details across cards. If several items share the same image and the words are what distinguish them, favor flat rows with small or no thumbnails. Keep placement consistent within a rail or grid unless the items serve different purposes.
- Keep the readable title, useful progress, statuses that need attention, and whatever people are comparing visible at rest. A field can matter on one screen and be optional on another. A little secondary detail can unfold on an overlay card; below-art captions already have room and rarely need a reveal. Leave longer descriptions and management actions to the detail view or a menu. A featured card can show more when its space and purpose justify it.
- If an overlay reveals details, let the caption make room from its anchored edge. Move the title, progress, and blur together, then fade the new text into the space. Keep the card's footprint steady. Offer the same detail on keyboard focus and without hover, and make the change instant with reduced motion. See [card reveal mechanics](references/card-reveals.md) when implementing or tuning the effect.

### Taper blur at the edge

- At the start of a scroll area, keep the top feather inside the bar so the first heading stays sharp. At the end, do the same for the bottom edge. Measure the scroll area the bar belongs to, including after a resize or content change.
- **Headers.** If a header uses backdrop blur, carry it across the full width behind the controls. When scroll content passes behind it, feather the blur downward past the header into sharp content. Don't replace the feather with a divider. Leave opaque headers alone.
- **Mobile bottom tab bars.** When page content scrolls behind the tabs, blur it behind the full bar, including the bottom safe area, and feather upward into the page. If the layout keeps content clear of the bar, use the same flat fill as the shell instead of decorative blur.
- **Mobile flyouts.** When the flyout's own content scrolls under a pinned header or footer, blur that content behind the controls. Feather down from the header and up from the footer. Treat the two edges independently so each feathers only while content runs underneath it. Sample the flyout's scroll content, not the dimmed page behind the flyout. Leave short, non-scrolling flyouts flat.
- On macOS, when the app draws under the native title bar, extend that same background and blur behind the native title and traffic lights. The title bar and header should read as one continuous surface, not two strips with a seam. Reserve the platform's title-bar inset for controls and preserve native dragging and window controls. Don't fake the native chrome if the window doesn't support this layout.
- Taper the blur radius, not just the opacity of one blurred layer. A masked, full-strength blur lets a sharp copy of the backdrop ghost through. Prefer a native progressive blur where available. Otherwise, overlapping masked layers can blend between nearby blur strengths, with the weakest blur reaching farthest. Use a theme-matched tint when the bar needs it for contrast; taper the tint with the blur.
- A feathered tint is not blur. Keep the bar transparent, sample the actual content beneath it, and keep tint separate from the filter. At rest, broad shapes should still show through the bar while fine detail softens. Scroll textured content under both edges and check the rendered result in the browser or native webview that ships. See [scroll edge blur](references/scroll-edge-blur.md).
- Reuse the taper where blur blends into adjacent content, such as a scroll edge or an artwork caption. Keep blur behind the controls and text, out of the hit area, and able to sample the intended backdrop. Measure the cost before repeating layered blur across a dense grid. A floating menu clips its blur to the panel instead of feathering into the page.

### Keep scrollbars quiet

- On desktop and web with a mouse or trackpad, default to a thin, rounded thumb. The thumb shows position and gives people something to drag. Skip visible tracks, arrow buttons, and corner blocks. If the platform reserves a gutter, let it blend into the surrounding surface instead of drawing a stripe.
- Keep the thumb visible and easy to grab. Give it enough length and a wider hit area than it appears to have where supported. Brighten it on hover and while dragging. Use one shared style for page and nested scroll areas, and match native controls to the active theme so fallback scrollbars don't draw a mismatched gutter.
- Leave native touch indicators alone. Preserve native wheel, trackpad, and keyboard scrolling instead of replacing it with a custom scrolling system. Widen the thumb where precise dragging matters. Hide a scrollbar only when another obvious, accessible way to scroll is available.

## Navigation

For a sidebar with related screens, make each named root open its landing view. Give the landing view the hero content; omit a duplicate “Home” or “Overview” subtab. Reveal only that root’s secondary destinations in a short indented list on the same surface. Selecting a child keeps its parent expanded; selecting the root returns directly to the landing view. Accent the active parent and give the current child a quiet selection fill.

Animate the nested list’s height and opacity with a quick exponential ease-out. Remove closing links from keyboard and accessibility navigation immediately. A short blur/fade can introduce the new content while the sidebar and header stay sharp and stationary. Replay on destination changes, keep it still on edits or ordinary rerenders, and switch immediately with reduced motion. At phone widths, keep the active section when changing layout and provide direct access to both its root and siblings.


Choose the layout by available width, not device type. A desktop window or split view at phone width uses the phone layout, including its flyouts.

| Layout | Primary navigation | Modal presentation |
| --- | --- | --- |
| Phone | Bottom app bar with tabs | Bottom flyout with iOS-style behavior, never a centered dialog |
| Tablet | Master-detail sidebar beside the selected content | Animated shadcn dialog, never a phone flyout |
| Wide web or desktop | Sidebar tabs | Animated shadcn dialog, never a phone flyout |

In the bottom app bar, space tabs evenly and center a consistent icon above each visible label. At rest, leave the tab backgrounds clear, including the selected tab. Accent the selected icon and label and mute inactive tabs while keeping them readable. Show a soft rounded fill on hover and make that fill one step brighter on press. These are interaction states, not a persistent selection pill. Animate the change quickly with no layout shift. Only show hover on hover-capable input, and keep keyboard focus visible and distinct from selection.

## Context menus

- Right-click on desktop and touch-and-hold on mobile open the same context menu for the same item. Share the actions, order, and behavior across inputs. Keep a discoverable way to open it without the gesture, such as a keyboard-accessible More actions button. A hold on an item should not fire its normal tap action or interrupt scrolling.
- On mobile, open the menu with a subtle backdrop wash: black at about 10% in dark mode, white at about 10% in light mode. Give each action a comfortably tall, full-width tap target with more padding than the desktop version. On desktop, keep the compact spacing and familiar behavior of a standard shadcn menu, without the page-wide wash.
- Blur what's directly behind the menu panel on both sizes. Clip the blur to the panel and use a theme tint for legibility. The mobile backdrop wash is separate from the panel blur.
- Use the shared exponential ease-out for all menu motion, including opening, closing, submenus, and the mobile backdrop wash. Keep transitions quick and remove movement and delay with reduced motion.

## Dialogs and flyouts

Implement the dialog and flyout as the same interaction with the same fields, actions, and dismissal policy. Change the presentation, not the flow. Use the existing dialog component on non-React stacks. Borrow the flyout behavior from iOS without copying its native controls.

- **Dismissible by default.** A click or tap on the backdrop closes the overlay. On phones, a downward swipe also closes the flyout, even when it's full-screen. Both gestures do the same thing as Cancel or `X`: close without saving or confirming. For a simple single-input form, discard unsaved edits without an extra prompt.
- Destructive confirmations follow the same default. Only the explicit confirm action can perform the destructive action. If a stock component blocks outside dismissal, adapt it or use an accessible component that supports it. The component's default is not a reason to lock the overlay.
- Block backdrop and swipe dismissal only for complex or multi-input forms or when an explicit requirement or established project rule calls for it. For complex forms, require a deliberate close action such as Cancel or `X`.
- Fit a short desktop or tablet dialog to its contents near the center. Even a full-screen dialog leaves backdrop space around it. On dialogs and flyouts, use the panel fill and backdrop to define the edge. Remove decorative borders, rings, and bright outlines from the panel itself, including stock component styles. Keep visible focus indicators on interactive controls.
- At phone width, bottom-anchor and vertically shrink-wrap short flyouts, including destructive confirmations and single-field forms. They enter from the bottom and sit at the bottom of the visible viewport, allowing for the safe area. When the keyboard opens, move the flyout up to sit just above it. Never center a short flyout or stretch it to full height. If content doesn't fit, grow to the available height and scroll the content. An explicitly full-screen flyout reaches the top without an extra gap.
- In a swipe-dismissible flyout, a downward drag first scrolls the content back to the top. Only once the content reaches the top should the flyout start following the drag.

### Keep forms linear

- Stack fields in one column. Keep the same reading and tab order on phones and wider screens. Extra width is room for breathing space, not a reason to put fields side by side.
- Keep short forms on one step. If a longer form asks users to make several distinct decisions, split it into steps. Show one field or a small related group at a time, in the same dialog or flyout rather than opening a new overlay for each step.
- Keep the overlay shell and action positions steady. Transition just the step content with a quick ease-out fade or short slide. With reduced motion, switch without movement or delay. Preserve entered values on Back, put focus at the start of the new step, and validate only the current step on Next. A multi-step form keeps its deliberate close behavior even if the current step shows only one field.

## Motion and feedback

- Fade or fade up on entrance. Start around 250 ms for small pieces and 400 ms for larger ones. Use exponential ease-out for transitions. Honor reduced-motion preferences.
- Give mobile tab switches, navigation, and actions like Confirm, OK, Send, and Done a subtle iOS-style haptic tick. Use a distinct confirmation haptic for successful completion. If haptics aren't available, skip them without adding a substitute effect.
- Make toasts, notifications, and other nonblocking alerts float and blur what's underneath. Fade and slide them in and out. Stack concurrent notices and let people dismiss each one. Use the dialog or flyout for a blocking alert.

### Stagger entrances by default

- When a group enters, fade its sibling blocks upward in reading order, including large tiles and static or noninteractive cards. Treat each card or section as one unit. Don't cascade its labels and icons separately or pile up delays across nested groups. Keep persistent navigation and immediate feedback out of the queue.
- Start the first item immediately and overlap the rest so the group reads as one wave. Start each item slightly below its resting position, about 10–12 px, with optional subtle scale from about 98%. A step of about 35 ms is a starting point, not a fixed rule. Cap the delay around 400 ms and start the remaining items together at the cap so even a long grid settles in under a second.
- For a simple cascade, prefer a shared opt-in CSS pattern over per-item timers or a new motion dependency. Animate opacity and transform without shifting layout. Apply the starting pose during the delay so items don't flash first. Put entrance motion on an outer wrapper if hover or press transforms run inside it.
- Give the group a stable identity for its destination, folder, or view. A search term or a row’s selected state makes a poor group key because it changes during ordinary use. Test by typing into a populated list midway through an entrance and by moving keyboard focus to a late item.
- Play the wave when a group first appears or a view is genuinely re-entered. Keep item identities stable so refetches and ordinary re-renders don't replay the wave; newly inserted items can enter on their own. Don't delay access to controls. Show a focused item immediately, and skip both the motion and delays when reduced motion is on.

## Check the result

For the UI you're changing, inspect the relevant widths and interaction states:

- Look for stock divider lines or dialog outlines, forms that compete with the page's main task, metadata crowding out the heading, and sidebar footer copy that nobody needs to navigate.
- Check blurred headers, mobile tab bars, and both edges of scrolling flyouts at rest and with high-contrast content passing underneath. Look for a smooth taper without ghosting or a hard line. In flyouts, verify that each edge follows the sheet's scroll content independently. On macOS, check for a seam at the native title bar and verify its controls and drag area still work.
- Check the page and nested scroll areas in light and dark themes where supported. The thumb should be easy to grab without a visible gutter. Verify keyboard scrolling and native touch indicators still work.
- Check the bottom bar at rest, on hover, while pressed, and with keyboard focus. Selection should stay clear without a filled pill or a shift in size or position.
- Open the same context menu by right-click, touch-and-hold, and the keyboard-accessible trigger. Check that the mobile wash dims in dark mode and brightens in light mode, the panel blurs locally, and touch targets are easy to hit without making the desktop menu oversized.
- Test clicking outside a confirmation at wide width, then tapping outside and swiping down at phone width. Include destructive confirmations when present. Verify each gesture closes without making changes, and that the same gestures leave complex forms open. Check a short flyout above the keyboard when applicable.
- Check form layout at phone and wider widths. In a stepped form, go forward and back to verify field values, focus, and stable action placement. Check reduced motion and confirm that a single-field step doesn't change the form's dismissal policy.
- Check a short and a long group reveal where applicable. Look for flashes, a drawn-out tail, or hover movement that competes with the entrance. Verify ordinary updates don't replay it and reduced motion reveals everything immediately.
