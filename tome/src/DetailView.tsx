import { useState } from 'react';
import { Check, Code2, Copy, FileText, Scan } from 'lucide-react';
import Markdown from 'react-markdown';
import { plate, type Entry } from './catalog/registry';

const views = [{ name: 'Preview', icon: Scan }, { name: 'Example code', icon: Code2 }, { name: 'Documentation', icon: FileText }] as const;

function ExampleCode({ entry }: { entry: Entry }) {
  const [result, setResult] = useState('Copy code');
  return <section aria-label="Example source" className="code-panel"><header><code>entries/{entry.slug}/Example.tsx</code>
    <button onClick={async () => {
      try { await navigator.clipboard.writeText(entry.source); setResult('Copied'); }
      catch { setResult('Select and copy below'); }
    }}>{result === 'Copied' ? <Check size={14} /> : <Copy size={14} />}<span aria-live="polite">{result}</span></button></header>
    <pre tabIndex={0}><code>{entry.source}</code></pre></section>;
}

export function DetailView({ entry }: { entry: Entry }) {
  const [view, setView] = useState<typeof views[number]['name']>('Preview');
  return <><header className="detail-heading"><div className="eyebrow"><i />Fig. {plate(entry.number)} <b>/</b> {entry.category}</div>
    <h1>{entry.title}<em>.</em></h1><p>{entry.description}</p></header>
    <div className="detail-nav" aria-label="Specimen view">{views.map(({ name, icon: Icon }) => <button key={name}
      aria-pressed={view === name} onClick={() => setView(name)}><Icon size={15} />{name}</button>)}</div>
    <div hidden={view !== 'Preview'}><entry.Playground /></div>
    {view === 'Example code' && <ExampleCode entry={entry} />}
    {view === 'Documentation' && <div className="prose"><Markdown>{entry.markdown}</Markdown></div>}
  </>;
}
