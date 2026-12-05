# Working on Arcane

## Start here

- Work on `main` in `ArcaneArts/Arcane` for skill changes. The former `ArcaneArts/ArcaneArts` repo is not the source of truth. This repo's `legacy` branch holds the old Dart/Flutter toolkit, not an earlier revision of these skills.
- Read [README.md](README.md) for the project and install instructions. For UX work, read [`skills/ux/SKILL.md`](skills/ux/SKILL.md) first. The skill is named `ux` and invoked as `$ux`. Its defaults can also apply without an explicit invocation when an agent recognizes the UI task.
- The skill is a set of fallback decisions, not a design-system replacement. Explicit requests and existing project rules come first. Default to React and shadcn only when the stack is open. Use `$reactbits` for the component and motion style and `$unslop` for copy; neither is bundled here.

For an app outside this workspace, start with the [review queue recipe](docs/build-review-queue.md). It uses the same screen source as Project Studio.

## Carry the decisions forward

For React library or catalog work, read [Tome's field guide](tome/GUIDE.md). Every public component, including showcase primitives, ships with a discoverable entry, runnable example, adjustable parameters, and Markdown in the same change. Keep `packages/arcane` independent of `tome`. Screen demos compose the public components rather than copying their markup.

Treat feedback on a particular app as evidence of a general design problem. The notes app and Prism were test cases, not templates. Keep the transferable decision in `SKILL.md` and put detailed techniques or visual examples in optional references.

- **Flat shell, useful text.** Give the sidebar, header, footer, and content one continuous surface. Use spacing and alignment before dividers or boxes. Test whether a label helps someone decide or act; don't use status dots or sidebar footer text to fill space.
- **Choose by what people scan.** Use flat, divider-free rows when words identify items. Use full-bleed cards when artwork identifies them. Keep identity and progress visible; reveal only secondary detail. The [card-reveal reference](skills/ux/references/card-reveals.md) explains how the caption makes room without shifting the grid.
- **Let width change the presentation.** Use tab bars and bottom flyouts at phone widths, and sidebars and dialogs at wider widths. A simple confirmation closes on outside tap or swipe without performing the action. Complex and multi-step forms require a deliberate close. Keep fields in a single column and split longer flows into small related steps.
- **Blur the intended content.** As content scrolls underneath a blurred header, mobile tab bar, or flyout edge, taper the blur radius into the content instead of fading out a fixed-strength blur. A flyout samples its own scroll area. A floating menu blurs only within its panel. Mobile long-press and desktop right-click open the same contextual actions, with roomier targets and a subtle backdrop tint on mobile.
- **Make motion quick and optional.** Use the shared exponential ease-out and a short, bounded stagger for entering groups. Don't replay on ordinary rerenders. Respect reduced motion and offer keyboard and touch access to useful interaction states.
- **Keep supporting UI quiet.** Default to the system theme, with light and dark choices. Use thin, trackless scrollbars for pointer layouts and leave native touch indicators alone. Use subtle haptics where available and skip them otherwise. Keep nonblocking notices dismissible and stackable.

## Edit, verify, and distribute

- Put reusable defaults in the skill entrypoint. Link examples, screenshots, and code by relative path inside the skill directory, and open them only when relevant. Don't link to local machine paths, private chats, or files in other checkouts. Keep project-specific values and implementations out of the general defaults.
- Verify skill frontmatter and relative links. If testing an install, run `python3 install.py --dest <temporary-directory>` and compare the full installed bundle with its source. If validating a UI example, check the states the guidance covers, not just a static desktop screenshot.
- Sync whole skill directories, including `references/`, assets, and `agents/` metadata where present. [install.py](install.py) handles copying, not dependency setup. Don't use installed copies or a symlink to the old repo as the source. Publishing a change and syncing local installs are separate actions; a local-only iteration is not a push.
