Tome is Arcane's working component catalog. **Components** contains the public React library, including the primitives that showcase it. **Screens** puts those components together into complete flows, including Field Library, Project Studio, Inbox and Edition Form.

## Use a specimen

The Components root opens its essentials collection with Button, Menu, List Tile, Bottom Tab Bar, and Sidebar. Choose **All components** for the complete library or **Showcase** for workbench helpers. Desktop roots open their landing screen and reveal the secondary destinations underneath. On phones, tap a root in the bottom bar and use its section links above the content. Each collection has a shareable address. Search always covers the whole current section.

Use the search in the top bar, or press `/`, to find a component by name, category, or description. Select a result to open its playground. Components opens in Grid on a fresh visit. Hover or focus a preview to expand its caption. On touch, the description is already visible and one tap opens the entry. Select List for flat rows. Search and the collection filters keep your chosen layout, and Tome remembers the choice across visits when storage is available. The address points to that playground, so you can share it. Close it to return to your results without clearing your search.

Change the parameters in **Preview**. **Reset** restores both the controls and the example's local state. **Code** shows the source of the running example. **Docs** explains the API, keyboard behavior, and usage.

## Use a component

For a separate app, run `sh scripts/create-review-queue.sh ../review-queue` from the Arcane checkout. The generated app includes Project Studio’s queue and a locally packed copy of Arcane.

In this pnpm workspace, depend on `@arcanearts/react` using `workspace:*`. Import the shared stylesheet once. The package exposes TypeScript source for bundlers such as Vite; it is not published to npm.

```tsx
import '@arcanearts/react/styles.css';
import { FancyProgress } from '@arcanearts/react';

export function DownloadProgress({ fraction }: { fraction: number }) {
  return <FancyProgress label="Downloading" value={fraction} />;
}
```

## Read the source without Tome

- `packages/arcane/src/index.ts` lists the public components. Each implementation exports its prop types.
- `tome/entries/<slug>/README.md` is the Markdown shown in Docs.
- `tome/entries/<slug>/Example.tsx` is both the executable example and the text shown in Code.
- `tome/entries/<slug>/entry.tsx` records its section, category, defaults, and adjustable parameters. Screen demos follow the same layout.
- The [legacy migration map](./LEGACY-MAP.md) connects the original Flutter components at `b7f6df7` to their Tome entries. Inspect an original with `git show b7f6df7:lib/component/input/cycle_button.dart`.

## Build a screen with these components

This is the path for a coding agent, or anyone, turning a task into UI with Arcane and the repository's `$ux` skill. Copy what the examples do; don't ask a model to guess the style.

1. **Name the task.** Write one sentence: what people come to this screen to see or do. Give that most of the space.
2. **Pick the parts.** Start from the table below. Open each entry and read its Docs tab.
3. **Copy the closest runnable example.** The Code tab is the exact source that runs. For a list with details and actions, start from [Inbox](entries/inbox/README.md). For a form, start from [Edition Form](entries/edition-form/README.md).
4. **Make the behavior choices below**, then adjust content and data. Change presentation only through the component props and the tokens in `packages/arcane/src/styles.css`.
5. **Check it** with the steps at the end of this section.

| Task | Components | Example |
| --- | --- | --- |
| Switch top-level sections | `AdaptiveNavigation`, or `Sidebar` and `BottomTabBar` with one `activeId` | [Sidebar](entries/sidebar/README.md), [Inbox](entries/inbox/README.md) |
| Show items people scan by name | `ListTile` rows in a labeled `ul`, `EmptyState` when none are left | [List Tile](entries/list-tile/README.md) |
| Act on one item | `Menu` in the row's `actions`, wrapped in `MenuTarget` for right-click and touch hold | [Menu Target](entries/menu-target/README.md) |
| Narrow a list | `SearchField`, `Selector` with `mode="segmented"` | [Search Field](entries/search-field/README.md), [Selector](entries/selector/README.md) |
| Run a command | `Button`: one `solid` action per region, quieter variants for the rest | [Button](entries/button/README.md) |
| Show details or a short task | `AdaptiveDialog`: a dialog on wide screens, a bottom sheet on phones | [Adaptive Dialog](entries/adaptive-dialog/README.md) |
| Confirm something irreversible | `ConfirmDialog` with `destructive` | [Confirm Dialog](entries/confirm-dialog/README.md) |
| Report what happened | A status line, or `ToastStack` for notices people may miss | [Toast Stack](entries/toast-stack/README.md) |

### Behavior choices

- **One state owner.** Keep the data, the selection, the filters and the open item in one component. Controls call back into it and keep no copy. Agents and people then change the same state through the same callbacks.
- **One action list per item.** Build the item's actions once and pass the same groups to its `Menu`, its `MenuTarget` and any detail buttons. Labels, order and shortcuts then match everywhere.
- **Width, not device.** `AdaptiveNavigation` switches on its container's width, and dialogs switch at 640 px. Don't branch on user agent.
- **Reversible first.** Archive, move and mark actions run at once and say what happened. Ask for confirmation only before something can't be undone. Escape, an outside tap and a swipe always cancel.
- **Focus goes somewhere sensible.** Dialogs focus their title and return focus to the opener. If the opener is gone, pass `returnFocus`.
- **Plain previews, quiet chrome.** No decorative motion or hover effects on empty space. Leave effects such as glass and image treatments for imagery that needs them.

### Compose the surfaces and motion

Start with the content people recognize. In [Collection](entries/collection/README.md), switching from List to Quilt changes both the layout and the item treatment. The list uses plain tiles. The quilt uses cards with spans. Tome’s Components index offers both presentations. The [Preview Card](entries/preview-card/README.md) keeps its title over the specimen and expands its blurred caption inside the same frame. Keep the playground canvas clear around a working example so its own surfaces are recognizable.

Open [Edge Blur](entries/edge-blur/README.md) and scroll the same lines under each edge. The host includes the full control area. The blur radius decreases into the scrolling text, and a separate theme tint keeps the controls legible. In the catalog shell and playground, the taper stays within the bar at a scroll boundary. A scrolling dialog measures its own content above and below independently.

Open [Inbox](entries/inbox/README.md) and switch folders. The group enters once in reading order. Star a message or type in Search mail and the remaining rows stay still. For the same effect, apply the shared `arc-enter` class to each entering sibling and set its zero-based `--arc-enter-order`. The `enterGroup` callback from `@arcanearts/react/motion` does this on mount and removes the class when the animation finishes. Give the group a key for its view or folder and each item a key for its record. The stylesheet supplies the curve, delay cap, focus treatment and reduced-motion behavior.

### Explore navigation in a scene

- In [Field Library](entries/field-library/README.md), open an edition, save it, and find it in Saved. Narrow the preview until the shelves move to bottom tabs. Scroll Browse to see the header and safe-area tab bar taper independently.
- In [Project Studio](entries/project-studio/README.md), choose a project from the sidebar or phone drawer. Find a proof from the [Top Bar](entries/top-bar/README.md), open it and follow the [Breadcrumbs](entries/breadcrumbs/README.md) back to the filtered project. Approving a proof updates its row.

### Filter, revise and page through proofs

In [Project Studio](entries/project-studio/README.md), open **Filters**, type a reviewer, and combine that selection with **Find a proof**. Collapse the sidebar and focus a destination to see its tooltip.

Open a proof in Project Studio and drop a PDF or PNG on **Revised proof**. Remove the file or choose a replacement. Try [Inline Alert](entries/inline-alert/README.md) to retry a failed preview.

In [Pagination](entries/pagination/README.md), select a proof, sort by **Edition**, then page to its new position. Filter by “cover” and change **Rows per page** to see the displayed range adjust.

### What uses UI SDK

The library uses shadcn's UI SDK (`@ui-sdk/react`) where it takes over behavior that would otherwise be hand-written. Arcane components and tokens still own the look.

| Part | Built on | Why |
| --- | --- | --- |
| `SearchField` | UI SDK `Input`, `InputGroup`, `InputClear` | Clear button, Escape-to-clear, focus return and change reasons come from the SDK. |
| `Selector` `mode="segmented"` | UI SDK `SegmentedControl` | Radio-group keyboard behavior, a single tab stop and the sliding indicator. |
| Tome's catalog search | UI SDK `Input` | Same value-change path for typing and agent actions. |
| `Button`, `ListTile`, navigation buttons | Native elements | A plain button or link already does the job. |
| `Menu`, `MenuTarget`, `AdaptiveDialog`, `ToastStack` | Radix | Focus trapping, typeahead, collision handling and the touch hold already work. Swapping them would change nothing people notice. |

Radix layers mark every Escape key press as handled before the focused element sees it, and SDK parts ignore handled events. `SearchField` handles this case. If you put another SDK part with Escape behavior inside a Radix dialog, mark its wrapper with `data-arc-escape-local` and trigger the SDK action through its controller.

### Check it

- Run `pnpm tome:check`. Every public export needs an entry, and every entry needs a runnable example and docs.
- Run `pnpm --dir tome workbench:check`. It builds Tome and drives it in headless Chromium and WebKit. Add assertions for your screen to a `scripts/check-*.mjs` file.
- Try the screen at phone and desktop widths, in light and dark, and with reduced motion. Use the keyboard alone, then touch: open the row menu by touch and hold, dismiss a confirmation by swiping, and confirm nothing changed.
- Where a bar blurs content scrolling beneath it, scroll textured content under it and check the rendered pixels, as `check-inbox.mjs` does. A computed style or a fade is not a blur.

## Browser agents

Tome registers UI SDK's `snapshot`, `act` and `query` tools with browsers that support WebMCP (`document.modelContext`). Elsewhere it registers nothing and every control works as usual. No server, model or API key is involved.

An agent may only change reversible demo state you can see:

- **No playground open:** set or clear the catalog search.
- **A playground open:** set text in a search or input field, or choose an option in a segmented control, inside the visible Preview. Nothing else.

Every step is checked against the page as it is: the target must be inside the active preview (or the catalog search), visible, and not under a hidden, inert or covered region. Presses, menus, dialogs, folder buttons, the Parameters panel, thumbnails, the Code and Docs tabs, a list behind an open dialog, and anything marked `data-agent-confirm` are refused. The rules live in `tome/src/agent.ts`.

To try it, open [Inbox](entries/inbox/README.md), call `snapshot`, then `act` with `{"steps":[{"ref":"Show","action":"setValue","args":["Unread"]}]}`. The list filters exactly as if you had clicked **Unread**. `scripts/check-agent.mjs` runs these calls through a test WebMCP host. It proves registration, permissions and the shared callbacks, not what a real model would choose to do.

Agents that write code learn from the same entries, props and checks as people. Registering browser tools doesn't teach anyone how to design a screen.

## Add to the catalog

1. Put the reusable component and its prop type in `packages/arcane/src/` and export them from `index.ts`. Keep dependencies pointing from Tome to the library, never the other way around.
2. Create `tome/entries/<kebab-case-name>/`. Write `Example.tsx` with a default component and a `Settings` type. Give the example real keyboard and pointer interactions where appropriate.
3. In `entry.tsx`, call `defineEntry<Settings>` with the example, defaults, controls, and a Lucide icon. Use section `components` or `screens`. Use `ParameterField` for controls; `defineEntry` supplies the shared frame, parameter panel, and reset. No route or sidebar edits are needed.
4. Write `README.md` in the same directory. Describe purpose, props, defaults, and accessibility. Record historical differences only when useful to a migrating caller. The index, navigation, and source views discover these files together.
5. Run `pnpm tome:check` and `pnpm build`, then open the entry. Try its controls, reset, source, and docs at desktop and phone widths. Add it to a screen demo when it helps explain how components work together.

## Catalog styling

The library owns its CSS tokens in `packages/arcane/src/styles.css`. Tome maps shadcn's theme to those tokens in `tome/src/theme.css`. Use the local shadcn controls in `tome/src/components/ui` for the shell. The shared playground has a plain surface. Hover, press, and focus feedback belong to the component being tested.

In [Edition House](entries/edition-house/README.md), each book opens on its cover. Its sidebar reveals only the secondary pages. Select a different edition to see one branch fold away while the other opens. The content blur/fade leaves navigation and the header sharp. On a phone, switch editions from the menu and sections from the bottom tabs.
