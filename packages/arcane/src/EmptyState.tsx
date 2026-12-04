import type { ReactNode } from 'react';

export type EmptyStateProps = { icon?: ReactNode; title: string; description?: string; action?: ReactNode };

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return <div className="arc-empty-state">
    {icon && <span aria-hidden="true">{icon}</span>}
    <p className="arc-empty-title">{title}</p>
    {description && <p className="arc-empty-description">{description}</p>}
    {action}
  </div>;
}
