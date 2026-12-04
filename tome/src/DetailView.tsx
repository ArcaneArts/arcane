import { useState } from 'react';
import { Check, Code2, Copy, FileText, Scan } from 'lucide-react';
import Markdown from 'react-markdown';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import type { Entry } from './catalog/registry';

function ExampleCode({ entry }: { entry: Entry }) {
  const [result, setResult] = useState('Copy code');
  return <section aria-label="Example source" className="code-panel"><header><code>{entry.slug}/Example.tsx</code>
    <Button variant="ghost" size="sm" onClick={async () => {
      try { await navigator.clipboard.writeText(entry.source); setResult('Copied'); }
      catch { setResult('Select and copy below'); }
    }}>{result === 'Copied' ? <Check /> : <Copy />}<span aria-live="polite">{result}</span></Button></header>
    <pre tabIndex={0}><code>{entry.source}</code></pre></section>;
}

export function EntryWorkbench({ entry }: { entry: Entry }) {
  return <Tabs defaultValue="preview" className="entry-workbench">
    <TabsList aria-label={`${entry.title} views`}>
      <TabsTrigger value="preview"><Scan />Preview</TabsTrigger>
      <TabsTrigger value="code" aria-label="Example code"><Code2 />Code</TabsTrigger>
      <TabsTrigger value="docs" aria-label="Documentation"><FileText />Docs</TabsTrigger>
    </TabsList>
    <TabsContent value="preview" forceMount className="data-[state=inactive]:hidden"><entry.Playground /></TabsContent>
    <TabsContent value="code"><ExampleCode entry={entry} /></TabsContent>
    <TabsContent value="docs"><div className="prose"><Markdown>{entry.markdown}</Markdown></div></TabsContent>
  </Tabs>;
}

export function DetailView({ entry }: { entry: Entry }) {
  return <div className="detail-view"><header className="page-heading"><h1>{entry.title}</h1><p>{entry.description}</p></header>
    <EntryWorkbench entry={entry} /></div>;
}
