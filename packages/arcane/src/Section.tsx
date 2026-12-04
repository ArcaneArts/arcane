import { useId, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';
import { EdgeBlur } from './EdgeBlur';

type Disclosure = { open: boolean; onOpenChange: (open: boolean) => void };

export type SectionProps = {
  title: string;
  description?: string;
  leading?: ReactNode;
  actions?: ReactNode;
  sticky?: boolean;
  glass?: boolean;
  disclosure?: Disclosure;
  children: ReactNode;
};

export function Section({ title, description, leading, actions, sticky = false, glass = false, disclosure, children }: SectionProps) {
  const id = useId();
  return <section className="arc-section" aria-labelledby={`${id}-title`}>
    <header className="arc-section-header" data-sticky={sticky}>
      {glass && <EdgeBlur edge="top" />}
      {leading}
      <div className="arc-section-copy"><h3 id={`${id}-title`}>{title}</h3>{description && <p>{description}</p>}</div>
      {actions}
      {disclosure && <ActionButton label={disclosure.open ? `Collapse ${title}` : `Expand ${title}`} iconOnly
        icon={<svg className="arc-section-chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>}
        aria-expanded={disclosure.open} aria-controls={`${id}-body`} onClick={() => disclosure.onOpenChange(!disclosure.open)} />}
    </header>
    <div id={`${id}-body`} hidden={disclosure?.open === false}>{children}</div>
  </section>;
}
