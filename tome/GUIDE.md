Tome is Arcane's working component catalog. **Components** contains the public React controls and the two primitives used to showcase them. **Screens** puts the controls together in a reader and a print queue.

## Use a specimen

Try a sample directly in the index, or open its name for the full playground. Change a parameter beside the preview. **Reset** restores both the controls and the example's local state. **Example code** shows the running example's source; **Documentation** explains the API, keyboard behavior, and port decisions.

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
- `tome/entries/<slug>/README.md` is the Markdown shown in Documentation.
- `tome/entries/<slug>/Example.tsx` is both the executable example and the text shown in Example code.
- `tome/entries/<slug>/entry.tsx` records its section, category, defaults, and adjustable parameters. Screen demos follow the same layout.
- The three Flutter sources are on `legacy` at commit `b7f6df7`. Each port names its original file. Inspect one with `git show b7f6df7:lib/component/input/cycle_button.dart`.

## Add to the catalog

1. Put the reusable component and its prop type in `packages/arcane/src/` and export them from `index.ts`. Keep dependencies pointing from Tome to the library, never the other way around.
2. Create `tome/entries/<kebab-case-name>/`. Write `Example.tsx` with a default component and a `Settings` type. Give the example real keyboard and pointer interactions where appropriate.
3. In `entry.tsx`, call `defineEntry<Settings>` with the example, defaults, controls, and a unique figure number. Use section `components` or `screens`. Use `ParameterField` for controls; `defineEntry` supplies the shared frame, parameter panel, and reset. No route or sidebar edits are needed.
4. Write `README.md` in the same directory. Describe purpose, props, defaults, accessibility, and any differences from the original. The index, navigation, and source views discover these files together.
5. Run `pnpm tome:check` and `pnpm build`, then open the entry. Try its controls, reset, source, and docs at desktop and phone widths. Add it to a screen demo when it helps explain how components work together.
