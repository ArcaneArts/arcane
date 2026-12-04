import { useState } from 'react';
import { CycleButton } from '@arcanearts/react';
import { GalleryHorizontalEnd, LayoutGrid, List, Repeat2 } from 'lucide-react';

const modes = ['Grid', 'List', 'Gallery'] as const;
const icons = { Grid: LayoutGrid, List, Gallery: GalleryHorizontalEnd };
export const variants = ['solid', 'soft', 'outline'] as const;
export type Settings = { variant: typeof variants[number]; disabled: boolean };

export default function Example({ variant, disabled }: Settings) {
  const [mode, setMode] = useState<typeof modes[number]>('Grid');
  const Icon = icons[mode];
  return <div className="cycle-example">
    <CycleButton label="View" values={modes} value={mode} onValueChange={setMode} variant={variant} disabled={disabled}
      renderValue={value => <><Icon size={16} />{value}<Repeat2 size={14} /></>} />
    <div className="cycle-stops" aria-hidden="true">{modes.map(item => <i key={item} data-current={item === mode} />)}</div>
  </div>;
}
