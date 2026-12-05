import { Card, Collection, ListTile, type CollectionProps } from '@arcanearts/react';

export const layouts = ['list', 'grid', 'quilt'] as const;
export type Settings = { layout: typeof layouts[number]; columns: number; gap: number; empty: boolean };
const titles = ['Cover proof', 'Endpapers', 'Colophon', 'First signature', 'Spot plate', 'Folded proof'];
export default function Example({ layout, columns, gap, empty }: Settings) {
  const Item = layout === 'list' ? ListTile : Card;
  const groups = [
    { id: 'proofs', title: 'Proofs', items: titles.slice(0, 3).map((title, index) => ({ id: title,
      columns: index === 0 ? 2 : 1, rows: index === 0 ? 2 : 1,
      content: <Item title={title} description={index === 0 ? 'Production notes attached' : undefined} /> })) },
    { id: 'press', title: 'Press', items: titles.slice(3).map(title => ({ id: title, content: <Item title={title} /> })) },
  ] satisfies CollectionProps['groups'];
  return <div className="collection-specimen"><Collection label="Studio records" groups={empty ? [] : groups}
    layout={layout} columns={columns} gap={gap} empty={<p>No production records.</p>} /></div>;
}
