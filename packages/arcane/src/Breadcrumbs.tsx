import type { ReactNode } from 'react';

type Ancestor = { label: string } & ({ href: string; onSelect?: never } | { href?: never; onSelect: () => void });
export type BreadcrumbsProps = { label?: string; ancestors: readonly Ancestor[]; current: string };

export function Breadcrumbs({ label = 'Breadcrumb', ancestors, current }: BreadcrumbsProps) {
  const parts: ReactNode[] = ancestors.map((part, index) => <li key={index}>
    {part.onSelect ? <button type="button" onClick={part.onSelect}>{part.label}</button> : <a href={part.href}>{part.label}</a>}
    <span aria-hidden="true">/</span>
  </li>);
  return <nav aria-label={label} className="arc-breadcrumbs"><ol>{parts}<li aria-current="page">{current}</li></ol></nav>;
}
