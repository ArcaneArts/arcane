import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ChevronRight, Search, SearchX, X } from 'lucide-react';
import { entries, type Entry } from './catalog/registry';
import type { Section } from './catalog/model';
import { EntryWorkbench } from './DetailView';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';

const filters = ['All', 'Primitives', 'Showcase'] as const;

function EntryRow({ entry, active, onSelect }: { entry: Entry; active: boolean; onSelect: () => void }) {
  const content = <><span className="row-icon"><entry.icon size={19} /></span><span className="row-text"><strong>{entry.title}</strong><small>{entry.category}</small></span><ChevronRight className="row-chevron" size={15} /></>;
  return <><button className="entry-row wide-row" aria-pressed={active} onClick={onSelect}>{content}</button>
    <a className="entry-row narrow-row" href={entry.href}>{content}</a></>;
}

export function IndexView({ section }: { section: Section }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<typeof filters[number]>('All');
  const [selectedSlug, select] = useState<string>();
  const search = useRef<HTMLInputElement>(null);
  const collection = entries.filter(entry => entry.section === section);
  const components = section === 'components';
  const title = components ? 'Components' : 'Screens';
  const filtered = collection.filter(entry => (group === 'All' || (group === 'Showcase') === (entry.category === 'Showcase')) &&
    `${entry.title} ${entry.category} ${entry.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  const selected = filtered.find(entry => entry.slug === selectedSlug) ?? filtered[0];
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && !(event.target instanceof HTMLElement && event.target.closest('input,textarea,select,[contenteditable=true]'))) {
        event.preventDefault(); search.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return <><header className="page-heading"><h1>{title}</h1><p>{components ? 'Explore the building blocks of Arcane UI.' : 'Try the components together in working screens.'}</p></header>
    <div className="catalog-layout"><section className="entry-index" aria-label={`${title} index`}>
      <div className="search"><Search size={16} /><Input ref={search} aria-label={`Search ${section}`} placeholder={`Search ${section}…`} type="search" value={query} onChange={event => setQuery(event.target.value)} />
        {query ? <Button variant="ghost" size="icon-xs" aria-label="Clear search" onClick={() => { setQuery(''); search.current?.focus(); }}><X /></Button> : <kbd>/</kbd>}</div>
      {components && <div className="filters" role="group" aria-label="Component collection">{filters.map(name => <Button key={name} variant="ghost" size="sm" aria-pressed={name === group} onClick={() => setGroup(name)}>{name}</Button>)}</div>}
      {selected ? <ul className="entry-list">{filtered.map((entry, index) => <li key={entry.slug} style={{ '--order': Math.min(index, 10) } as CSSProperties}>
        <EntryRow entry={entry} active={entry === selected} onSelect={() => select(entry.slug)} /></li>)}</ul>
        : <div className="empty"><SearchX size={22} /><h2>No matches</h2><p>Try another name or category.</p><Button variant="outline" size="sm" onClick={() => { setQuery(''); setGroup('All'); search.current?.focus(); }}>Clear filters</Button></div>}
    </section>
    {selected && <section className="inline-workbench" aria-label="Workbench" key={selected.slug}>
      <header className="workbench-heading"><div><h2>{selected.title}</h2><p>{selected.description}</p></div><Button asChild variant="ghost" size="icon-sm"><a href={selected.href} title="Open full playground" aria-label={`Open ${selected.title} playground`}><ArrowUpRight /></a></Button></header>
      <EntryWorkbench entry={selected} /></section>}</div></>;
}
