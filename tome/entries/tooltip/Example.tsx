import { useState } from 'react';
import { Button, Tooltip } from '@arcanearts/react';
import { Undo2 } from 'lucide-react';

export type Settings = { side: 'top' | 'right' | 'bottom' };
export default function Example({ side }: Settings) {
  const [revision, setRevision] = useState(4);
  return <div><Tooltip label="Undo last edit" side={side}><Button iconOnly label="Undo last edit" icon={<Undo2 size={18} />}
    disabled={revision === 1} onClick={() => setRevision(current => current - 1)} /></Tooltip>
    <span aria-live="polite">Revision {revision}</span></div>;
}
