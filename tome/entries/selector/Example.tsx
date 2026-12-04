import { useState } from 'react';
import { Selector, type SelectorOption } from '@arcanearts/react';

export const modes = ['select', 'cards'] as const;
export type Settings = { mode: typeof modes[number]; disabled: boolean };
type Stock = 'vellum' | 'linen' | 'kraft';
const stock: readonly SelectorOption<Stock>[] = [
  { value: 'vellum', label: 'Vellum', description: 'Smooth, warm white' },
  { value: 'linen', label: 'Linen', description: 'Soft woven texture' },
  { value: 'kraft', label: 'Kraft', description: 'Out of stock', disabled: true },
];

export default function Example({ mode, disabled }: Settings) {
  const [value, setValue] = useState<Stock | null>('vellum');
  return <div className="input-example"><Selector<Stock> label="Paper stock" options={stock} allowNone value={value} onChange={setValue} mode={mode} disabled={disabled} />
    <output>{stock.find(option => option.value === value)?.label ?? 'No stock selected'}</output></div>;
}
