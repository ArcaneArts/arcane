import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { SpecimenFrame } from '@arcanearts/react';
import { entries, plate, type Entry } from './catalog/registry';
import type { Section } from './catalog/model';
import { Engraving } from './Engraving';

export function EntryCard({ entry, index }: { entry: Entry; index: number }) {
  return <article className="entry-card enter" style={{ '--order': index } as CSSProperties}>
    <SpecimenFrame label={`${entry.title} sample`} paper={entry.paper}>
      <span className="plate-tag" aria-hidden="true">Fig. {plate(entry.number)}</span>
      <entry.Preview />
    </SpecimenFrame>
    <a className="entry-link" href={entry.href}><div><small className="micro">{entry.category}</small><h2>{entry.title}</h2></div><ArrowUpRight size={17} /></a>
    <p>{entry.description}</p>
  </article>;
}

export function IndexView({ section }: { section: Section }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const search = useRef<HTMLInputElement>(null);
  const collection = entries.filter(entry => entry.section === section);
  const components = section === 'components';
  const filtered = collection.filter(entry => (group === 'All' || (group === 'Showcase' ? entry.category === group : entry.category !== 'Showcase')) &&
    `${entry.title} ${entry.category} ${entry.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && !(event.target instanceof HTMLElement && event.target.closest('input,textarea,select,[contenteditable=true]'))) {
        event.preventDefault(); search.current?.focus();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return <>
    <header className="index-heading"><div><div className="eyebrow"><i />The Arcane Library</div>
      <h1>{components ? 'Component index' : 'Screen studies'}<em>.</em></h1>
      <p>{components ? 'Browse live components, tune their parameters, and read the source.' : 'Try the components together in small, working screens.'}</p></div><Engraving /></header>
    <div className="index-tools"><div className="filters" aria-label="Component collection">
      {(components ? ['All', 'Primitives', 'Showcase'] : ['All']).map(name => <button key={name} aria-pressed={name === group} onClick={() => setGroup(name)}>
        {name === 'All' ? `All ${section}` : name}{name === 'All' && <span>{collection.length}</span>}</button>)}
    </div><div className="search"><Search size={16} /><input ref={search} aria-label={`Search ${section}`} placeholder={`Find a ${components ? 'component' : 'screen'}…`} type="search" value={query} onChange={event => setQuery(event.target.value)} />
      {query ? <button aria-label="Clear search" onClick={() => { setQuery(''); search.current?.focus(); }}><X size={13} /></button> : <kbd>/</kbd>}</div></div>
    {filtered.length ? <div className="entry-grid" data-section={section}>{filtered.map((entry, index) => <EntryCard key={entry.slug} entry={entry} index={index} />)}</div>
      : <div className="empty"><h2>No matches</h2><p>No {section} match “{query}” in this collection.</p><button onClick={() => { setQuery(''); setGroup('All'); search.current?.focus(); }}>Clear filters</button></div>}
  </>;
}
