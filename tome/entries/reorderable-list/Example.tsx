import { useState } from 'react';
import { ReorderableList, type ReorderableItem } from '@arcanearts/react';

export const modes = ['move', 'swap'] as const;
export type Settings = { mode: typeof modes[number]; locked: boolean; drag: boolean };
const names = ['Cover proof', 'Endpapers', 'Colophon', 'First signature', 'Paper sample'];
const start = names.map(name => ({ id: name, label: name }));

export default function Example({ mode, locked, drag }: Settings) {
  const [items, setItems] = useState<ReorderableItem[]>(start);
  return <div className="collection-specimen"><ReorderableList label="Proof order" mode={mode} drag={drag}
    items={items.map(item => ({ ...item, locked: locked && item.id === 'First signature' }))} onReorder={setItems} /></div>;
}
