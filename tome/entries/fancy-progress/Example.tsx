import { FancyProgress } from '@arcanearts/react';

export type Settings = { percent: number; spark: boolean; indeterminate: boolean; thickness: number };

export default function Example({ percent, spark, indeterminate, thickness }: Settings) {
  return <div className="progress-example">
    <div><span>Typesetting</span><strong>{indeterminate ? '…' : `${percent}%`}</strong></div>
    <FancyProgress label="Typesetting" value={indeterminate ? undefined : percent / 100} thickness={thickness} spark={spark} />
  </div>;
}
