import { type PointerEvent, type ReactNode } from 'react';
import { SpecimenFrame } from '@arcanearts/react';

function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const surface = event.currentTarget;
  const bounds = surface.getBoundingClientRect();
  surface.style.setProperty('--mouse-x', `${event.clientX - bounds.left}px`);
  surface.style.setProperty('--mouse-y', `${event.clientY - bounds.top}px`);
}

export function PreviewSurface({ children, label }: { children: ReactNode; label: string }) {
  return <div className="preview-surface" onPointerMove={moveSpotlight}>
    <SpecimenFrame label={label}>{children}</SpecimenFrame>
  </div>;
}
