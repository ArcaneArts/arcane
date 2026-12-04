import type { CSSProperties } from 'react';

export type EdgeBlurProps = {
  edge: 'top' | 'bottom';
  tint?: number;
  className?: string;
};

export function EdgeBlur({ edge, tint = 58, className }: EdgeBlurProps) {
  return <span aria-hidden="true" className={className ? `arc-edge-blur ${className}` : 'arc-edge-blur'} data-edge={edge}
    style={{ '--arc-edge-tint': `${tint}%` } as CSSProperties}>
    <span className="arc-edge-blur-far" />
    <span className="arc-edge-blur-near" />
    <span className="arc-edge-blur-core" />
    <span className="arc-edge-blur-tint" />
  </span>;
}
