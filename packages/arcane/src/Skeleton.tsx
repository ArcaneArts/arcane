import type { CSSProperties } from 'react';

export type SkeletonProps = { width?: CSSProperties['width']; height?: CSSProperties['height']; className?: string };

export function Skeleton({ width, height, className }: SkeletonProps) {
  return <span aria-hidden="true" className={className ? 'arc-skeleton ' + className : 'arc-skeleton'} style={{ width, height }} />;
}
