# Working on the review queue

Run `pnpm dev` for live editing and `pnpm build` to type-check and build. The local Arcane archive is a dependency of this app. Import its public components from `@arcanearts/react`; `main.tsx` loads the shared styles.

Start with `main.tsx` for application wiring, `projects.ts` for sample data, and `Example.tsx` for the ReviewQueue component. Replace the sample data at the entry point. Keep project, reviewer and proof IDs stable when changing labels. Proof IDs are unique across projects.

| Interaction | Where to make the change |
| --- | --- |
| Switch projects | `AdaptiveNavigation` receives the active project ID. It shows a collapsible sidebar in a wide container and a drawer in a narrow one. |
| Find a proof | `SearchField` edits the title query. `Combobox` edits the owner ID inside a `Popover`, which opens as a bottom sheet on phones. Both filters apply to the same list. |
| Open and return | A `ListTile` sets the active proof ID. Closing the `AdaptiveDialog` or following its breadcrumb clears that ID and returns focus to the row. The filters live in the queue and survive dismissal. |
| Attach a revision | `FilePicker` accepts one PDF or PNG up to 5 MiB. The queue stores accepted files by proof ID in memory. Refreshing clears them. |
