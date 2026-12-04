import type { CSSProperties, ReactNode } from 'react';
import { Section } from './Section';

export type CollectionItem = { id: string; content: ReactNode; columns?: number; rows?: number };
export type CollectionGroup = { id: string; title: string; description?: string; items: readonly CollectionItem[] };
export type CollectionProps = {
  label: string;
  groups: readonly CollectionGroup[];
  layout?: 'list' | 'grid' | 'quilt';
  columns?: number;
  gap?: number;
  empty?: ReactNode;
};

export function Collection({ label, groups, layout = 'list', columns = 3, gap = 8, empty = 'No items.' }: CollectionProps) {
  const count = Math.max(1, Math.round(columns));
  return <div role="region" aria-label={label} className="arc-collection" data-layout={layout}
    style={{ '--arc-collection-columns': count, '--arc-collection-gap': `${gap}px` } as CSSProperties}>
    {groups.length === 0 ? empty : groups.map(group => <Section key={group.id} title={group.title} description={group.description}>
      {group.items.length === 0 ? empty : <ul className="arc-collection-items">
        {group.items.map(item => <li key={item.id} style={layout === 'quilt' ? {
          '--arc-collection-span': Math.min(count, Math.max(1, Math.round(item.columns ?? 1))),
          '--arc-collection-rows': Math.max(1, Math.round(item.rows ?? 1)),
        } as CSSProperties : undefined}>{item.content}</li>)}
      </ul>}
    </Section>)}
  </div>;
}
