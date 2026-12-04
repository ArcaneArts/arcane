import { useState } from 'react';
import { FloatingActions } from '@arcanearts/react';
import { Plus } from 'lucide-react';

export const directions = ['up', 'left'] as const;
export type Settings = { direction: typeof directions[number]; allowNote: boolean };
export default function Example({ direction, allowNote }: Settings) {
  const [result, setResult] = useState('No item created');
  return <div className="floating-example"><output>{result}</output>
    <FloatingActions label="New" icon={<Plus size={16} />} direction={direction} actions={[
      { id: 'proof', label: 'Proof', onPress: () => setResult('Proof created') },
      { id: 'note', label: 'Note', disabled: !allowNote, onPress: () => setResult('Note created') },
    ]} />
  </div>;
}
