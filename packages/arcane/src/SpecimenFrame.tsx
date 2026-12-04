import type { ReactNode } from 'react';

export type Paper = 'vellum' | 'sage' | 'clay' | 'slate';
export type SpecimenFrameProps = { label: string; paper?: Paper; grid?: boolean; children: ReactNode };

export function SpecimenFrame({ label, paper = 'vellum', grid = true, children }: SpecimenFrameProps) {
  return <section aria-label={label} className="arc-frame" data-paper={paper} data-grid={grid}>
    <span className="arc-registration" aria-hidden="true" />
    <div className="arc-frame-content">{children}</div>
  </section>;
}
