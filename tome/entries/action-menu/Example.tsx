import { useState } from 'react';
import { ActionMenu, ConfirmDialog, type ActionMenuProps } from '@arcanearts/react';
import { Ellipsis, Pin, Trash2 } from 'lucide-react';

export const variants = ['quiet', 'outline', 'solid', 'inline'] as const satisfies readonly ActionMenuProps['variant'][];
export type Settings = { context: boolean; iconOnly: boolean; variant: typeof variants[number] };

export default function Example({ context, iconOnly, variant }: Settings) {
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState('Proof on desk');
  return <div className="input-example"><ActionMenu label="Proof actions" icon={<Ellipsis size={18} />} iconOnly={iconOnly} variant={variant}
    contextTarget={context && <span>Cover proof</span>} groups={[
      { id: 'proof', label: 'Proof', actions: [
        { id: 'pin', label: 'Pin proof', icon: <Pin size={16} />, shortcutKey: 'p', onSelect: () => setResult('Proof pinned') },
        { id: 'publish', label: 'Publish proof', disabled: true, onSelect: () => setResult('Proof published') },
      ] },
      { id: 'remove', actions: [{ id: 'delete', label: 'Delete draft', icon: <Trash2 size={16} />, destructive: true, onSelect: () => {
        setConfirm(true);
      } }] },
    ]} />
    <ConfirmDialog open={confirm} onOpenChange={setConfirm} title="Delete draft?" description="The draft will leave your desk."
      confirmLabel="Delete" destructive onConfirm={() => setResult('Draft deleted')} />
    <output>{result}</output>
  </div>;
}
