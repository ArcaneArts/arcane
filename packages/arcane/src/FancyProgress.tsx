import type { CSSProperties } from 'react';

export type FancyProgressProps = {
  label: string;
  value?: number;
  spark?: boolean;
  thickness?: number;
};

export function FancyProgress({ label, value, spark = true, thickness = 6 }: FancyProgressProps) {
  const percent = value === undefined ? undefined : Math.round(Math.min(1, Math.max(0, value)) * 100);
  const style: CSSProperties = { height: thickness };
  return <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100}
    aria-valuenow={percent} className="arc-progress" data-moving={percent === undefined} style={style}>
    <span className="arc-progress-fill" data-spark={spark && percent !== 0}
      style={{ width: percent === undefined ? '36%' : `${percent}%` }} />
  </div>;
}
