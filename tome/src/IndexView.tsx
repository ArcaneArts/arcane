import { useEffect, useState, type MouseEvent, type RefObject } from 'react';
import { Grid2X2, List, Search, SearchX, X } from 'lucide-react';
import { PreviewCard } from '@arcanearts/react';
import { entries, type Entry } from './catalog/registry';
import type { Section } from './catalog/model';
import { openPlayground } from './navigation';
import { enterGroup } from '@arcanearts/react/motion';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';

const filters = ['Essentials', 'All', 'Showcase'] as const;
const essentials = ['button', 'menu', 'list-tile', 'bottom-tab-bar', 'sidebar', 'search-field', 'form-field', 'selector', 'adaptive-dialog', 'toast-stack', 'data-table', 'empty-state'];
/** Complete everyday flows first; the effects showcase last. */
const screenOrder = ['field-library', 'project-studio', 'inbox', 'edition-form', 'studio-chat', 'print-queue', 'reading-desk', 'proof-lab'];
const screenRank = (slug: string) => { const rank = screenOrder.indexOf(slug); return rank === -1 ? screenOrder.length : rank; };

export function CatalogSearch({ section, query, onChange, input, dialogOpen }: {
  section: Section;
  query: string;
  onChange: (value: string) => void;
  input: RefObject<HTMLInputElement | null>;
  dialogOpen: boolean;
}) {
  useEffect(() => {
    if (dialogOpen) return;
    function shortcut(event: KeyboardEvent) {
      if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && !(event.target instanceof HTMLElement && event.target.closest('input,textarea,select,[contenteditable=true]'))) {
        event.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [dialogOpen, input]);

  return <div className="search" role="search"><Search size={16} aria-hidden="true" />
    <Input ref={input} aria-label={`Search ${section}`} placeholder={`Search ${section}…`} type="search" value={query}
      onValueChange={onChange} />
    {query ? <Button variant="ghost" size="icon-xs" aria-label="Clear search" onClick={() => { onChange(''); input.current?.focus(); }}><X /></Button>
      : <kbd aria-hidden="true">/</kbd>}
  </div>;
}

function EntryCard({ entry, visual }: { entry: Entry; visual: boolean }) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openPlayground(entry);
  }
  if (visual && entry.section === 'components') return <li className="entry-card">
    <PreviewCard href={entry.href} title={entry.title} description={entry.description} aria-haspopup="dialog" onClick={open}
      preview={<div className="catalog-specimen" data-category={entry.category}><entry.Thumbnail /></div>} />
  </li>;
  return <li className="entry-card">
    {visual && <div className="entry-art" inert aria-hidden="true" data-agent-hidden><div><entry.Thumbnail /></div></div>}
    <div className="entry-caption">
      {!visual && <entry.icon size={20} strokeWidth={1.6} aria-hidden="true" />}
      <div><h2><a href={entry.href} aria-haspopup="dialog" onClick={open}>{entry.title}</a></h2><p>{entry.description}</p></div>

    </div>
  </li>;
}

export function IndexView({ section, title, query, clearQuery }: { section: Section; title: string; query: string; clearQuery: () => void }) {
  const [group, setGroup] = useState<typeof filters[number]>('Essentials');
  const [layout, setLayout] = useState<'grid' | 'list'>(() => {
    try { return localStorage.getItem('tome-component-layout') === 'list' ? 'list' : 'grid'; }
    catch { return 'grid'; }
  });
  function chooseLayout(next: 'grid' | 'list') {
    setLayout(next);
    try { localStorage.setItem('tome-component-layout', next); } catch { /* Storage is optional. */ }
  }
  const search = query.trim().toLowerCase();
  const terms = search.split(/\s+/);
  const catalog = entries.filter(entry => entry.section === section);
  const cards = search ? catalog.filter(entry => {
    const text = `${entry.title} ${entry.category} ${entry.description}`.toLowerCase();
    return terms.every(term => text.includes(term));
  }) : section === 'screens' ? [...catalog].sort((left, right) => screenRank(left.slug) - screenRank(right.slug))
    : group === 'All' ? catalog
    : group === 'Showcase' ? catalog.filter(entry => entry.category === 'Showcase')
    : essentials.flatMap(slug => catalog.filter(entry => entry.slug === slug));

  const visual = section === 'components' ? layout === 'grid' : !search;
  return <>
    <header className="page-heading gallery-heading"><h1>{title}</h1>
      <div className="catalog-tools">
      {section === 'components' && !search && <div className="filters" role="group" aria-label="Component collection">
        {filters.map(name => <Button key={name} variant="ghost" size="sm" aria-pressed={name === group} onClick={() => setGroup(name)}>{name}</Button>)}
      </div>}
      {section === 'components' && <div className="filters" role="group" aria-label="Component layout">
        <Button variant="ghost" size="icon" aria-label="Grid view" title="Grid view" aria-pressed={layout === 'grid'} onClick={() => chooseLayout('grid')}><Grid2X2 /></Button>
        <Button variant="ghost" size="icon" aria-label="List view" title="List view" aria-pressed={layout === 'list'} onClick={() => chooseLayout('list')}><List /></Button>
      </div>}</div>
    </header>
    <p className="sr-only" role="status">{cards.length} {section} found</p>
    {cards.length > 0 ? <ul key={group} ref={enterGroup} data-section={section} data-searching={search ? '' : undefined} className={visual ? 'entry-grid' : 'entry-list'} aria-label={title}>
      {cards.map(entry => <EntryCard key={entry.slug} entry={entry} visual={visual} />)}
    </ul> : <div className="empty"><SearchX size={22} aria-hidden="true" /><h2>No matches</h2><p>Try another name or category.</p>
      <Button variant="outline" size="sm" onClick={() => { clearQuery(); }}>Clear filters</Button></div>}
  </>;
}
