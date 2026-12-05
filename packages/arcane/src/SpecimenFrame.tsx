import type { ReactNode } from 'react';

export type FramePattern = 'dots' | 'grid' | 'plain';
export type SpecimenFrameProps = { label: string; pattern?: FramePattern; children: ReactNode };

export function SpecimenFrame({ label, pattern = 'plain', children }: SpecimenFrameProps) {
  return <section aria-label={label} className="arc-frame" data-pattern={pattern}>
    <div className="arc-frame-content">{children}</div>
  </section>;
}
