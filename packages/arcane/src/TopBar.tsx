import type { ReactNode } from 'react';

export type TopBarProps = { title: string; leading?: ReactNode; actions?: ReactNode };

export function TopBar({ title, leading, actions }: TopBarProps) {
  return <div className="arc-nav-header">{leading}<span className="arc-nav-title" title={title}>{title}</span>{actions}</div>;
}
