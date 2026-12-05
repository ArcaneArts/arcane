import type { ReactNode } from 'react';
import { SpecimenFrame } from '@arcanearts/react';

export function PreviewSurface({ children, label }: { children: ReactNode; label: string }) {
  return <div className="preview-surface">
    <SpecimenFrame label={label}>{children}</SpecimenFrame>
  </div>;
}
