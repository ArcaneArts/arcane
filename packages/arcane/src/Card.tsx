import { useId, type ReactNode } from 'react';

export type CardProps = { title: string; description?: string; leading?: ReactNode; trailing?: ReactNode; children?: ReactNode; variant?: 'soft' | 'outline' | 'dashed' };

export function Card({ title, description, leading, trailing, children, variant = 'soft' }: CardProps) {
  const id = useId();
  return <article className="arc-card" aria-labelledby={id} data-variant={variant}>
    <header>{leading}<div className="arc-card-label"><p id={id}>{title}</p>{description && <small>{description}</small>}</div>{trailing}</header>
    {children && <div className="arc-card-body">{children}</div>}
  </article>;
}
