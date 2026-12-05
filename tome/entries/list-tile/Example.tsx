import { useState } from 'react';
import { ListTile } from '@arcanearts/react';
import { Eye } from 'lucide-react';

export const modes = ['plain', 'action', 'switch', 'checkbox'] as const;
export const positions = ['leading', 'trailing'] as const;
export type Settings = { mode: typeof modes[number]; glass: boolean; controlPosition: typeof positions[number] };
export default function Example({ mode, glass, controlPosition }: Settings) {
  const [value, setValue] = useState<boolean | 'mixed'>('mixed');
  const props = { title: 'Proof visible', description: 'Show the latest proof to reviewers', leading: <Eye size={17} />, appearance: glass ? 'glass' as const : 'plain' as const, controlPosition };
  const control = mode === 'checkbox' ? <ListTile {...props} mode="checkbox" value={value} onChange={setValue} /> :
    mode === 'switch' ? <ListTile {...props} mode="switch" value={value === true} onChange={setValue} /> :
    mode === 'action' ? <ListTile {...props} mode="action" onPress={() => setValue(value !== true)} /> : <ListTile {...props} />;
  return <div className="input-example">{control}<output>{value === 'mixed' ? 'Some reviewers' : value ? 'All reviewers' : 'No reviewers'}</output></div>;
}
