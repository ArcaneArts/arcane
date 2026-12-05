import { useState } from 'react';
import { Button, Popover } from '@arcanearts/react';

export type Settings = { alignment: 'start' | 'center' | 'end' };
export default function Example({ alignment }: Settings) {
  const [open, setOpen] = useState(false);
  const [annotations, setAnnotations] = useState(true);
  return <Popover open={open} onOpenChange={setOpen} align={alignment} trigger={<Button label="Proof settings" variant="outline" />}
    title="Proof settings" description="Choose what appears on the proof.">
    <label><input type="checkbox" checked={annotations} onChange={event => setAnnotations(event.target.checked)} /> Show annotations</label>
  </Popover>;
}
