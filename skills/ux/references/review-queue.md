# Build a filtered review queue

For Arcane checkouts with the external starter, run this from the Arcane root with Node 22.13+ and pnpm 11.15.1. Choose a new destination directory.

```sh
sh scripts/create-review-queue.sh ../review-queue
cd ../review-queue
pnpm dev
```

The starter packs the private React library locally. Its `AGENTS.md` maps interactions to components, `main.tsx` loads the public styles, `projects.ts` supplies sample data, and `Example.tsx` contains the same queue that Tome runs in Project Studio. Preserve the archive with the app's manifest and lockfile. Use `pnpm build` in the generated app for a production build. In an existing application, keep its stack and adapt the interaction choices below.

- Keep the active project, title query, reviewer ID and open proof ID in the queue. Combine the title and owner filters before rendering the rows. A searchable Combobox inside a Popover can share its controls with a phone sheet. Escape closes the option list first. Name collapsed sidebar commands with accessible labels and focusable Tooltips.
- Open the detail from the row and return focus to that row on dismissal. Keep filters in the parent so closing the detail restores the same results. Key attachments and approvals by stable record IDs, including when different records have the same display title.
- Offer a native File Picker alongside drag and drop. Send both inputs through the same validation. Keep the last accepted file when a replacement fails and show the reason beside the field with an Inline Alert. Explain whether files stay local or are uploaded.
- For a paged table, filter and sort the full result before slicing the visible page. Keep selection by record ID. Update the range and boundary buttons when filtering or changing page size.

Try a combined filter, an empty result, opening a match, attaching a file and returning. Reopen the record and then another one to check attachment isolation. Exercise desktop keyboard and phone touch. Arcane's `pnpm review-queue:check` installs and builds a fresh external app and drives this workflow.
