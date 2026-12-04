## Data Table

`DataTable` renders a native table. Use the same API for read-only reports and sortable, selectable data.

```tsx
import { DataTable } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<DataTable label="Proofs" rows={[{ id: 'cover', sheets: 40 }]} rowId={row => row.id}
  columns={[{ id: 'sheets', heading: 'Sheets', cell: row => row.sheets, numeric: true,
    compare: (left, right) => left.sheets - right.sheets }]} />
```

- Pass `label`, `rows`, stable `rowId`, and one or more `columns`. Each column has a stable ID, heading, and cell renderer, with optional `compare`, pixel `width` (default `160`), and `numeric` alignment.
- Columns with `compare` sort ascending on the first click, then toggle direction. Omit every compare function for a static table. `footer` renders a cell per column. `empty` defaults to “No rows.”
- `striped`, `compact`, and `stickyHeader` default to `false`. Set `maxHeight` to create a bounded scroll area. `pinnedColumns` defaults to `0` and pins leading columns during horizontal scrolling.
- Optional `selection` takes an ID set, a row label function, and a change callback. The header checkbox only updates the supplied rows, leaving selections from other pages alone.

Focus the scroll region to use browser scroll keys. Sort buttons report direction using `aria-sort`. Selection uses native checkboxes, with a mixed header state when only some rows are selected. Add labeled actions inside your cell renderer instead of depending on pointer-only row gestures.

Adapts `lib/component/view/{data_table,static_table}.dart`. A single CSS scroll area replaces synchronized Flutter views. This version pins a single header row and one or more leading columns; it does not freeze arbitrary body rows.
