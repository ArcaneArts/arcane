import type { ReactNode } from 'react';

export type FancyIconProps = { icon: ReactNode; size?: number; tone?: 'neutral' | 'accent'; label?: string };

export function FancyIcon({ icon, size = 20, tone = 'neutral', label }: FancyIconProps) {
  return <span className="arc-fancy-icon" data-tone={tone} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
    style={{ width: size + 20, height: size + 20 }}><span aria-hidden="true" style={{ width: size, height: size }}>{icon}</span></span>;
}
