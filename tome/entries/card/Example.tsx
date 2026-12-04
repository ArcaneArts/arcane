import { useState } from 'react';
import { ActionButton, Card, FancyIcon } from '@arcanearts/react';
import { FileText, Pin } from 'lucide-react';

export const variants = ['soft', 'outline', 'dashed'] as const;
export type Settings = { variant: typeof variants[number]; showBody: boolean };
export default function Example({ variant, showBody }: Settings) {
  const [pinned, setPinned] = useState(false);
  return <div className="input-example"><Card title="Second edition" description="4 proofs" variant={variant} leading={<FancyIcon icon={<FileText />} />}
    trailing={<ActionButton label="Pin edition" icon={<Pin size={14} />} iconOnly aria-pressed={pinned} onClick={() => setPinned(value => !value)} />}>
    {showBody && <p>{pinned ? 'Pinned to your desk' : 'Last proof updated this morning'}</p>}
  </Card></div>;
}
