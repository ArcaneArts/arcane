# Build a review queue with Arcane

Use this recipe for a searchable collection with an owner filter, a detail view and local attachments. Start from the Arcane checkout with Node 22.13 or later and pnpm 11.15.1. These commands create a new sibling directory and launch the app.

```sh
sh scripts/create-review-queue.sh ../review-queue
cd ../review-queue
pnpm dev
```

Pass a new directory name to the setup script. It packs the local private React library into the new app, copies Project Studio's working recipe and installs the dependencies. Keep `arcane-react.tgz` alongside the generated package manifest and lockfile when moving the app. React 19 and Vite 7 compile the package's TypeScript source. Run `pnpm build` for a type-checked production build and `pnpm preview` to serve it.

## Connect your data

Edit `projects.ts` in the generated app or pass your own projects and reviewers from `main.tsx`. Each proof has an application-wide stable ID, a display title and an owner ID matching a reviewer. Titles and reviewer names can change without moving approvals or attachments between records. The sample records and the types they implement are in [projects.ts](../tome/entries/project-studio/projects.ts) and [Example.tsx](../tome/entries/project-studio/Example.tsx).

The generated app includes its own [AGENTS.md](../starters/review-queue/AGENTS.md) with a map of the controls and their state.

The starter imports `@arcanearts/react/styles.css` once and uses `--arc-bg` and `--arc-ink` on the document. The root's `color-scheme: light dark` follows the system. For an existing app with a theme picker, set the root's `color-scheme` to the selected theme so portaled dialogs follow it too. See [main.tsx](../starters/review-queue/main.tsx) and [app.css](../starters/review-queue/app.css).

## Check the workflow

Open **Filters**, choose Mira Chen, then search for “Estuary”. Open the remaining proof, attach a revision and follow the breadcrumb back. Reopen the proof to see the same filename. Clear the title search and open Contour key to check that its attachment is separate.

From the Arcane root, `pnpm review-queue:check` creates a temporary external app with the same setup script, installs and builds it, then drives that workflow in headless Chromium at desktop and phone widths. Install the test dependencies with `pnpm install` and the browser with `pnpm --dir tome exec playwright install chromium`.
