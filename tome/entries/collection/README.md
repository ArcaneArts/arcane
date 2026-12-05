## Collection

Pass named groups of arbitrary React content to `Collection`. Each group becomes a section and a semantic list.

```tsx
import { Card, Collection } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

<Collection label="Studio records" layout="quilt" groups={[
  { id: 'proofs', title: 'Proofs', items: [
    { id: 'cover', columns: 2, rows: 2, content: <Card title="Cover proof" /> },
    { id: 'endpapers', content: <Card title="Endpapers" /> },
  ] },
]} />
```

- `label` names the region. `groups` contains stable group IDs, titles, optional descriptions, and item arrays. Each item has a stable ID and `content`.
- `layout` defaults to `list`; `grid` uses identical tracks; `quilt` honors each item’s optional `columns` and `rows` spans, both `1` by default.
- `columns` defaults to `3`; `gap` defaults to `8` pixels. Columns contract at narrow container widths, and item spans cannot exceed the available tracks.
- `empty` replaces “No items.” for an empty group or collection.

The runnable example renders plain List Tiles in List view and Cards in Grid and Quilt. Switch layouts to compare the same records.

Rows follow source order for reading and keyboard navigation. The quilt does not use dense placement, which could make keyboard order diverge from visual order. Items are not focusable unless their content is interactive.

Adapts legacy `lib/component/collection/{collection,section}.dart` and `lib/component/layout/carpet.dart`. CSS grid replaces runtime packing and does not infer spans from image dimensions. Compose with `RefreshRegion` for older and newer pages; the caller controls paging and feeds the groups.
