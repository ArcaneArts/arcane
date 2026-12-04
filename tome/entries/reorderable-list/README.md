## Reorderable List

`ReorderableList` lets the caller own the order. Update your state with the item array passed to `onReorder`.

```tsx
import { useState } from 'react';
import { ReorderableList, type ReorderableItem } from '@arcanearts/react';
import '@arcanearts/react/styles.css';

export function ProofOrder() {
  const [items, setItems] = useState<ReorderableItem[]>([{ id: 'cover', label: 'Cover' }, { id: 'endpapers', label: 'Endpapers' }]);
  return <ReorderableList label="Proof order" items={items} onReorder={setItems} />;
}
```

- `label` names the list. Give each item a stable `id` and `label`; `content` optionally replaces its visible label.
- Setting `fixed` stops the row from initiating a move but allows other rows to displace it. `locked` keeps the row in its slot and prevents crossing it.
- `mode` defaults to `move`, which shifts intervening rows. `swap` exchanges the source and destination instead. `drag` defaults to `true` and enables desktop pointer handles.

Drag a handle onto the destination row, or use the labeled Move up/down buttons with a keyboard or touch. Invalid moves do nothing. Keyboard focus stays with the moved row and the new position is announced.

Adapts legacy `lib/util/better_list_view.dart`. Native drag events replace Flutter’s drag proxy; explicit touch controls replace long-press dragging so vertical scrolling stays native.
