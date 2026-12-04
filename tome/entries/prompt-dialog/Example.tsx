import { useState } from 'react';
import { ActionButton, PromptDialog } from '@arcanearts/react';

export const kinds = ['text', 'textarea', 'email', 'password'] as const;
export type Settings = { kind: typeof kinds[number]; prefill: boolean };

export default function Example({ kind, prefill }: Settings) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('Nothing saved');
  const label = { text: 'Edition title', textarea: 'Proof note', email: 'Reviewer email', password: 'Review passcode' }[kind];
  const value = { text: 'Pocket edition', textarea: 'Check the cover proof.', email: 'proofs@example.org', password: '' }[kind];
  return <div className="control-example">
    <PromptDialog open={open} onOpenChange={setOpen} title={`Edit ${label.toLowerCase()}`} description="The value changes only when you save."
      fieldLabel={label} kind={kind} initialValue={prefill ? value : ''} maxLength={200}
      trigger={<ActionButton label="Open prompt" variant="outline" />}
      onConfirm={saved => setResult(kind === 'password' ? 'Passcode set' : `Saved: ${saved}`)} />
    <output>{result}</output>
  </div>;
}
