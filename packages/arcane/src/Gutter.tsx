import type { ReactNode } from 'react';

export type GutterProps = { enabled?: boolean; maxWidth?: number | string; children: ReactNode };

export function Gutter({ enabled = true, maxWidth = '72rem', children }: GutterProps) {
  return <div className="arc-gutter" data-enabled={enabled} style={{ maxWidth: enabled ? maxWidth : undefined }}>{children}</div>;
}
