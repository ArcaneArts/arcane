import { titlebarDragRegion } from './windowChrome';
import { useRef, useState, type PointerEvent } from 'react';
import { EdgeBlur } from '@arcanearts/react';
import { Check, Code2, Copy, FileText, Scan, X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import Markdown from 'react-markdown';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import type { Entry } from './catalog/registry';

import { useScrollEdges } from './useScrollEdges';

function ExampleCode({ entry }: { entry: Entry }) {
  const [result, setResult] = useState('Copy code');
  return <section aria-label="Example source" className="code-panel"><header><code>{entry.slug}/Example.tsx</code>
    <Button variant="ghost" size="sm" onClick={async () => {
      try { await navigator.clipboard.writeText(entry.source); setResult('Copied'); }
      catch { setResult('Select and copy below'); }
    }}>{result === 'Copied' ? <Check /> : <Copy />}<span aria-live="polite">{result}</span></Button></header>
    <pre tabIndex={0}><code>{entry.source}</code></pre></section>;
}

function EntryWorkbench({ entry }: { entry: Entry }) {
  const [firstLine, ...body] = entry.markdown.trimStart().split(/\r?\n/);
  const docs = firstLine?.trimEnd() === `## ${entry.title}` ? body.join('\n').trimStart() : entry.markdown;
  return <Tabs defaultValue="preview" className="entry-workbench">
    <TabsList aria-label={`${entry.title} views`}>
      <TabsTrigger value="preview"><Scan />Preview</TabsTrigger>
      <TabsTrigger value="code" aria-label="Example code"><Code2 />Code</TabsTrigger>
      <TabsTrigger value="docs" aria-label="Documentation"><FileText />Docs</TabsTrigger>
    </TabsList>
    <TabsContent value="preview" forceMount className="data-[state=inactive]:hidden"><entry.Playground /></TabsContent>
    <TabsContent value="code"><ExampleCode entry={entry} /></TabsContent>
    <TabsContent value="docs"><div className="prose"><Markdown>{docs}</Markdown></div></TabsContent>
  </Tabs>;
}

export function PlaygroundDialog({ entry, onClose, onReturnFocus }: { entry: Entry; onClose: () => void; onReturnFocus: () => void }) {
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  useScrollEdges(panel);
  const title = useRef<HTMLHeadingElement>(null);
  const swipe = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const closing = useRef(false);

  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    onClose();
  }

  function startSwipe(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'touch' || !event.isPrimary || !matchMedia('(max-width: 640px)').matches || panel?.scrollTop !== 0) return;
    if (event.target instanceof Element && event.target.closest('button')) return;
    swipe.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function swipeDistance(event: PointerEvent<HTMLElement>) {
    const start = swipe.current;
    if (!start || start.pointer !== event.pointerId) return 0;
    const vertical = event.clientY - start.y;
    return vertical > Math.abs(event.clientX - start.x) ? vertical : 0;
  }

  function resetSwipe() {
    swipe.current = null;
    panel?.style.removeProperty('--swipe-offset');
  }

  return <Dialog.Root open onOpenChange={open => { if (!open) dismiss(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="playground-overlay" />
      <Dialog.Content ref={setPanel} className="playground-dialog" onEscapeKeyDown={event => {
        if (!(event.target instanceof Element)) return;
        const focusedDialog = event.target.closest('[role="dialog"], [role="alertdialog"]');
        if (event.target.closest('[data-arc-escape-local]') || focusedDialog && focusedDialog !== panel) event.preventDefault();
      }} onOpenAutoFocus={event => {
        event.preventDefault(); title.current?.focus({ preventScroll: true });
      }} onCloseAutoFocus={event => {
        event.preventDefault(); onReturnFocus();
      }}>
        <header className="playground-header" data-tauri-drag-region={titlebarDragRegion} onPointerDown={startSwipe} onPointerMove={event => {
          if (swipe.current?.pointer === event.pointerId) panel?.style.setProperty('--swipe-offset', `${swipeDistance(event)}px`);
        }} onPointerUp={event => {
          const passedThreshold = swipeDistance(event) > 88;
          resetSwipe();
          if (passedThreshold) dismiss();
        }} onLostPointerCapture={resetSwipe}>
          <EdgeBlur edge="top" />
          <div className="playground-inner" data-tauri-drag-region={titlebarDragRegion}>
            <Dialog.Title ref={title} tabIndex={-1}>{entry.title}</Dialog.Title>
            <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close playground"><X /></Button></Dialog.Close>
          </div>
        </header>
        <div className="playground-inner playground-body">
          <Dialog.Description>{entry.description}</Dialog.Description>
          <EntryWorkbench entry={entry} />
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
