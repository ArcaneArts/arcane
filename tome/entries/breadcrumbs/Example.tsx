import { useState } from 'react';
import { Breadcrumbs, Button } from '@arcanearts/react';

export type Settings = { project: string };

export default function Example({ project }: Settings) {
  const [view, setView] = useState<'studio' | 'project' | 'proof'>('proof');
  const studio = { label: 'Studio', onSelect: () => setView('studio') };
  const parent = { label: project, onSelect: () => setView('project') };
  const ancestors = view === 'proof' ? [studio, parent] : view === 'project' ? [studio] : [];
  return <div className="example-panel"><Breadcrumbs current={view === 'proof' ? 'Cover proof' : view === 'studio' ? 'Studio' : project}
    ancestors={ancestors} />
    {view === 'studio' && <Button label={`Open ${project}`} onClick={parent.onSelect} />}
    {view === 'project' && <Button label="Open Cover proof" onClick={() => setView('proof')} />}
  </div>;
}
