Tome is Arcane's working component catalog. **Components** contains the public React library, including the primitives that showcase it. **Screens** puts those components together in Reading Desk, Print Queue, Edition Form, Studio Chat, and Proof Lab.

## Use a specimen

Essentials opens with Button, Menu, List Tile, Bottom Tab Bar, and Sidebar. Choose **All** for the complete library or **Showcase** for workbench helpers. Search always covers the whole current section.

Use the search in the top bar, or press `/`, to find a component by name, category, or description. Open a card to try it in a full-screen playground. The address points to that playground, so you can share it. Close it to return to the grid without clearing your search.

Change the parameters in **Preview**. **Reset** restores both the controls and the example's local state. **Code** shows the source of the running example. **Docs** explains the API, keyboard behavior, and usage.

## Use a component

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

## Add to the catalog

**For coding agents:** start with the catalog entry's Markdown and runnable example. Use the repository's `$ux` skill and its UI SDK behavior recipe for anything the example doesn't cover. For example, a mail folder screen should reuse `AdaptiveNavigation`, `ListTile`, and `Menu`, not generate its own sidebar, tap targets, or right-click handler.

**For browser agents:** Tome registers UI SDK's WebMCP tools when the browser supports them. Try `snapshot`, then `act` with `{"steps":[{"ref":"Search components","action":"setValue","args":["sidebar"]}]}`. Search text can be set or cleared on the component and screen indexes. This does not expose arbitrary playground actions. Ordinary search works without WebMCP.

1. Put the reusable component and its prop type in `packages/arcane/src/` and export them from `index.ts`. Keep dependencies pointing from Tome to the library, never the other way around.
2. Create `tome/entries/<kebab-case-name>/`. Write `Example.tsx` with a default component and a `Settings` type. Give the example real keyboard and pointer interactions where appropriate.
3. In `entry.tsx`, call `defineEntry<Settings>` with the example, defaults, controls, and a Lucide icon. Use section `components` or `screens`. Use `ParameterField` for controls; `defineEntry` supplies the shared frame, parameter panel, and reset. No route or sidebar edits are needed.
4. Write `README.md` in the same directory. Describe purpose, props, defaults, and accessibility. Record historical differences only when useful to a migrating caller. The index, navigation, and source views discover these files together.
5. Run `pnpm tome:check` and `pnpm build`, then open the entry. Try its controls, reset, source, and docs at desktop and phone widths. Add it to a screen demo when it helps explain how components work together.

## Catalog styling

The library owns its CSS tokens in `packages/arcane/src/styles.css`. Tome maps shadcn's theme to those tokens in `tome/src/theme.css`. Use the local shadcn controls in `tome/src/components/ui` for the shell. The shared playground has a plain surface. Hover, press, and focus feedback belong to the component being tested.
