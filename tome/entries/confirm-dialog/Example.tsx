import { useState } from 'react';
import { ActionButton, ConfirmDialog } from '@arcanearts/react';
import { Trash2 } from 'lucide-react';

export type Settings = { verify: boolean; destructive: boolean; ignoreCase: boolean };

export default function Example({ verify, destructive, ignoreCase }: Settings) {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  return <div className="control-example">
    <ConfirmDialog open={open} onOpenChange={setOpen} title="Delete proof?" description="This removes the draft proof from this edition."
      trigger={<ActionButton label="Delete proof" icon={<Trash2 size={16} />} iconOnly variant="outline" />}
      confirmLabel="Delete" destructive={destructive} verification={verify ? { text: 'DELETE', ignoreCase } : undefined}
      onConfirm={() => setCount(value => value + 1)} />
    <output>{count === 0 ? 'Proof still on desk' : `Deleted ${count} ${count === 1 ? 'proof' : 'proofs'}`}</output>
  </div>;
}
