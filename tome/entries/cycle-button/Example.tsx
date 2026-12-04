import { useState } from 'react';
import { CycleButton } from '@arcanearts/react';
import { GalleryHorizontalEnd, LayoutGrid, List, Repeat2 } from 'lucide-react';

const modes = ['Grid', 'List', 'Gallery'] as const;
const icons = { Grid: LayoutGrid, List, Gallery: GalleryHorizontalEnd };
export const variants = ['solid', 'soft', 'outline'] as const;
export type Settings = { variant: typeof variants[number]; disabled: boolean };

const assets = ['Prism', 'Orbit', 'Fold'] as const;
function Artwork({ name }: { name: typeof assets[number] }) {
  return <svg aria-hidden="true" viewBox="0 0 96 72" className="asset-art" data-art={name} fill="none" stroke="currentColor" strokeWidth="1.35">
    {name === 'Prism' ? <g>{[0, 1, 2, 3, 4, 5, 6, 7].map(layer => <path key={layer} transform={`translate(0 ${layer * 2.8})`} d="m20 27 30-16 26 13-30 16z" />)}</g>
      : name === 'Orbit' ? <g transform="rotate(-32 48 36)">{[0, 1, 2, 3, 4, 5, 6].map(layer => <ellipse key={layer} cx={40 + layer * 2.6} cy="36" rx="13" ry="23" />)}</g>
      : <g>{[0, 1, 2, 3, 4, 5, 6, 7].map(layer => <path key={layer} transform={`translate(${layer * 2.7} 0)`} d="M20 49 36 13l20 40-17-9z" />)}</g>}
  </svg>;
}

export default function Example({ variant, disabled }: Settings) {
  const [mode, setMode] = useState<typeof modes[number]>('Grid');
  const Icon = icons[mode];
  return <div className="cycle-example" data-view={mode}><header><strong>Assets</strong>
    <CycleButton label="View" values={modes} value={mode} onValueChange={setMode} variant={variant} disabled={disabled}
      renderValue={value => <><Icon size={16} />{value}<Repeat2 size={14} /></>} />
    </header><ul aria-label={`${mode} layout`}>{assets.map(name => <li key={name}><Artwork name={name} /><span>{name}</span></li>)}</ul>
  </div>;
}
