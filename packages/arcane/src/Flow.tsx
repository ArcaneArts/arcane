import type { ReactNode } from 'react';

export type FlowMode = 'row' | 'column' | 'wrap' | 'stack';
export type FlowProps = { mode?: FlowMode; gap?: number; children: ReactNode };

export function Flow({ mode = 'column', gap = 8, children }: FlowProps) {
  return <div className="arc-flow" data-mode={mode} style={{ gap }}>{children}</div>;
}
