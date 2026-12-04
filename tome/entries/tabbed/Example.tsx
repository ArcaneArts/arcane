import { Tabbed } from '@arcanearts/react';

export const placements = ['top', 'bottom'] as const;
export type Settings = { placement: typeof placements[number]; keepMounted: boolean };
export default function Example({ placement, keepMounted }: Settings) {
  return <div className="input-example"><Tabbed label="Proof views" placement={placement} keepMounted={keepMounted} items={[
    { id: 'proof', label: 'Proof', children: <p>Second edition, page 14</p> },
    { id: 'notes', label: 'Notes', children: <input className="arc-control" aria-label="Proof note" placeholder="Try typing a note" /> },
    { id: 'archive', label: 'Archive', disabled: true, children: <p>Not archived</p> },
  ]} /></div>;
}
