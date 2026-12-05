import { useState } from 'react';
import { Selector, type SelectorOption } from '@arcanearts/react';

export const modes = ['segmented', 'cards', 'select'] as const;
export type Settings = { mode: typeof modes[number]; disabled: boolean; allowNone: boolean };
type Speed = 'standard' | 'express' | 'overnight';
const speeds: readonly SelectorOption<Speed>[] = [
  { value: 'standard', label: 'Standard', description: '3–5 business days · Free' },
  { value: 'express', label: 'Express', description: '1–2 business days · $12' },
  { value: 'overnight', label: 'Overnight', description: 'Not available for this address', disabled: true },
];

export default function Example({ mode, disabled, allowNone }: Settings) {
  const [speed, setSpeed] = useState<Speed | null>('standard');
  const chosen = speeds.find(option => option.value === speed);
  return <div className="example-panel">
    {allowNone
      ? <Selector<Speed> label="Delivery speed" options={speeds} mode={mode} disabled={disabled} allowNone emptyLabel="Decide later" value={speed} onChange={setSpeed} />
      : <Selector<Speed> label="Delivery speed" options={speeds} mode={mode} disabled={disabled} value={speed ?? 'standard'} onChange={setSpeed} />}
    <output>{chosen ? `${chosen.label}: ${chosen.description}` : 'Delivery speed not chosen yet'}</output>
  </div>;
}
