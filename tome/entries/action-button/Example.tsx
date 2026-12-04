import { useState } from 'react';
import { ActionButton } from '@arcanearts/react';
import { Pin } from 'lucide-react';

export const variants = ['quiet', 'outline', 'solid', 'inline'] as const;
export type Settings = { variant: typeof variants[number]; iconOnly: boolean; disabled: boolean };
export default function Example({ variant, iconOnly, disabled }: Settings) {
  const [pinned, setPinned] = useState(false);
  return <div className="control-example"><ActionButton label="Pin proof" icon={<Pin size={16} />} aria-pressed={pinned} onClick={() => setPinned(value => !value)} {...{ variant, iconOnly, disabled }} />
    <output>{pinned ? 'Pinned' : 'Not pinned'}</output></div>;
}
