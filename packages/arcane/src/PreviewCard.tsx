import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';

export type PreviewCardProps = Pick<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick' | 'aria-haspopup' | 'target' | 'rel'> & {
  href: string;
  title: string;
  description: string;
  preview: ReactNode;
};

export function PreviewCard({ title, description, preview, ...link }: PreviewCardProps) {
  const detail = useId();
  return <article className="arc-preview-card">
    <div className="arc-preview-image" aria-hidden="true" data-agent-hidden inert>{preview}</div>
    <div className="arc-preview-caption">
      <div aria-hidden="true" className="arc-preview-material"><i /><i /><i /></div>
      <h2><a {...link} aria-describedby={detail}>{title}</a></h2>
      <div className="arc-preview-detail"><div><p id={detail}>{description}</p></div></div>
    </div>
  </article>;
}
