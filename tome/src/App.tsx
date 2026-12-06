import { titlebarDragRegion } from './windowChrome';
import { useEffect, useRef, useState } from 'react';
import { EdgeBlur, Sidebar } from '@arcanearts/react';
import { library } from './catalog/sections';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { entries } from './catalog/registry';
import { CatalogSearch, IndexView } from './IndexView';
import { PlaygroundDialog } from './DetailView';
import { useScrollEdges } from './useScrollEdges';
import { ThemeControl } from './ThemeControl';
import { closePlayground, currentRoute, useRoute } from './navigation';
import guide from '../GUIDE.md?raw';
import migration from '../LEGACY-MAP.md?raw';

export default function App() {
  const [shell, setShell] = useState<HTMLDivElement | null>(null);
  useScrollEdges(shell, true);
  const path = useRoute();
  const entry = entries.find(item => item.href === `#${path}`);
  const origin = entry && history.state?.tomeOrigin;
  const rootPath = entry ? '/' + entry.section : path;
  const root = library.find(item => item.id === rootPath || item.children?.some(child => child.id === rootPath));
  const child = root?.children?.find(item => item.id === (entry ? origin : path));
  const page = child?.id ?? root?.id ?? path;
  const section = root?.id === '/components' ? 'components' : root?.id === '/screens' ? 'screens' : undefined;
  const readingMigration = page === '/guide/legacy';
  const title = entry?.title ?? (readingMigration ? 'Legacy migration map' : child?.label ?? root?.label) ?? 'Not found';
  const main = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [queries, setQueries] = useState({ components: '', screens: '' });
  function clearSectionSearch(id: string) {
    const key = id.split('/')[1];
    if (key === 'components' || key === 'screens') setQueries(current => current[key] ? { ...current, [key]: '' } : current);
  }
  const previous = useRef(page);
  useEffect(() => {
    document.title = `${title} · Tome`;
    if (previous.current !== page) {
      if (!entry) main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      previous.current = page;
    }
  }, [entry, page, title]);

  return <><div className="shell" ref={setShell}><a className="skip" href="#main" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
    <header className="topbar" data-tauri-drag-region={titlebarDragRegion}><EdgeBlur edge="top" /><div className="topbar-inner" data-tauri-drag-region={titlebarDragRegion}>
      <a className="brand" href="#/components" aria-label="Tome"><img src="./tome.svg" alt="" /><span>Tome</span></a>
      {section && <CatalogSearch section={section} input={search} query={queries[section]} dialogOpen={Boolean(entry)}
        onChange={value => setQueries(current => ({ ...current, [section]: value }))} />}
      <ThemeControl />
    </div></header>
    <div className="shell-content">
      <div className="library-sidebar" onClick={event => {
        const link = (event.target as Element).closest('a');
        if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) clearSectionSearch(link.hash.slice(1));
      }}>
        <Sidebar label="Library" items={library} activeId={page} hrefFor={id => '#' + id} />
      </div>
      <nav className="library-nav" aria-label="Library">
        <EdgeBlur edge="bottom" className="library-nav-blur" />
        {library.map(item => <a key={item.id} href={'#' + item.id} aria-current={root?.id === item.id ? 'page' : undefined}
          onClick={() => clearSectionSearch(item.id)}>{item.icon}<span>{item.label}</span></a>)}
      </nav>
      <main id="main" className="workspace arc-screen-enter" ref={main} tabIndex={-1} key={page}>
        {root?.children && <nav className="library-subnav" aria-label={root.label + ' sections'}>
          {root.children.map(item => <a key={item.id} href={'#' + item.id} aria-current={page === item.id ? 'page' : undefined}
            onClick={() => clearSectionSearch(item.id)}>{item.label}</a>)}
        </nav>}
        {section && root ? <IndexView section={section} title={child?.label ?? root.label} collection={child?.id.split('/').at(-1)}
        query={queries[section]} clearQuery={() => { setQueries(current => ({ ...current, [section]: '' })); search.current?.focus(); }} />
        : root?.id === '/guide'  ? <GuidePage migration={readingMigration} />
        : <section className="page-heading"><h1>Page not found</h1><a href="#/components">Return to components</a></section>}</main>
    </div></div>
    {entry && <PlaygroundDialog key={entry.slug} entry={entry} onClose={() => closePlayground(entry.section)} onReturnFocus={() => {
      if (currentRoute() !== page) return;
      const card = main.current?.querySelector<HTMLAnchorElement>(`a[href="${entry.href}"]`);
      (card ?? search.current)?.focus({ preventScroll: true });
    }} />}
  </>;
}

function GuidePage({ migration: showMigration }: { migration: boolean }) {
  return <>
    <header className="page-heading">
      {showMigration && <a className="guide-back" href="#/guide">Field guide</a>}
      <h1>{showMigration ? 'Legacy migration map' : 'Field guide'}</h1>
    </header>
    <div className="prose"><Markdown remarkPlugins={[remarkGfm]} components={{
      a: ({ href, children }) => {
        const entry = entries.find(item => href === `entries/${item.slug}/README.md`);
        return <a href={entry?.href ?? (href === './LEGACY-MAP.md' ? '#/guide/legacy' : href)}>{children}</a>;
      },
      table: ({ children }) => <div className="guide-table"><table>{children}</table></div>,
    }}>{showMigration ? migration.replace(/^# [^\n]+\n+/, '') : guide}</Markdown></div>
  </>;
}
