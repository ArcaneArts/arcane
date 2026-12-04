import { useState } from 'react';
import { ActionButton, CommandMenu } from '@arcanearts/react';

export type Settings = { initialQuery: string; canPublish: boolean };

export default function Example({ initialQuery, canPublish }: Settings) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('No command run');
  return <div className="control-example"><CommandMenu open={open} onOpenChange={setOpen} title="Proof commands" description="Search the available proof actions."
    initialQuery={initialQuery} trigger={<ActionButton label="Find a command" variant="outline" />}
    items={[
      { id: 'new', label: 'New proof', keywords: ['create', 'draft'] },
      { id: 'publish', label: 'Publish proof', keywords: ['release', 'live'], disabled: !canPublish },
      { id: 'archive', label: 'Archive proof', keywords: ['remove', 'hide'] },
    ]} onSelect={id => setResult(`Ran ${id}`)} /><output>{result}</output></div>;
}
