import { useState } from 'react';
import { ActionButton, AdaptiveDialog, Tile, type AdaptiveDialogProps } from '@arcanearts/react';

export const placements = ['adaptive', 'center', 'bottom'] as const satisfies readonly AdaptiveDialogProps['placement'][];
export type Settings = { placement: typeof placements[number]; explicit: boolean; long: boolean };

export default function Example({ placement, explicit, long }: Settings) {
  const [open, setOpen] = useState(false);
  return <AdaptiveDialog open={open} onOpenChange={setOpen} placement={placement} dismissal={explicit ? 'explicit' : 'outside'}
    trigger={<ActionButton label="Open proof details" variant="outline" />} title="Proof details" description="Second edition, ready for review."
    footer={<ActionButton label="Done" variant="solid" onClick={() => setOpen(false)} />}>
    {long ? Array.from({ length: 24 }, (_, index) => <Tile key={index} title={`Proof page ${index + 1}`} description="Approved for this round" />)
      : <p>The cover and interior proofs are ready to compare.</p>}
  </AdaptiveDialog>;
}
