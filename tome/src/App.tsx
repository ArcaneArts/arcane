import { titlebarDragRegion } from './windowChrome';
import { useEffect, useRef, useState } from 'react';
import { EdgeBlur } from '@arcanearts/react';
import { BookOpen, Component, PanelsTopLeft } from 'lucide-react';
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

const destinations = [
  { slug: 'components', title: 'Components', icon: Component },
  { slug: 'screens', title: 'Screens', icon: PanelsTopLeft },
  { slug: 'guide', title: 'Field guide', icon: BookOpen },
] as const;

export default function App() {
  const [shell, setShell] = useState<HTMLDivElement | null>(null);
  useScrollEdges(shell, true);
  const path = useRoute();
  const readingMigration = path === '/guide/legacy';
  const entry = entries.find(item => item.href === `#${path}`);
  const destination = destinations.find(item => path === `/${item.slug}` || entry?.section === item.slug || (readingMigration && item.slug === 'guide'));
  const section = destination?.slug === 'guide' ? undefined : destination?.slug;
  const title = entry?.title ?? (readingMigration ? 'Legacy migration map' : destination?.title) ?? 'Not found';
  const main = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [queries, setQueries] = useState({ components: '', screens: '' });
  const page = readingMigration ? path : (destination?.slug ?? path);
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
      <nav className="library-nav" aria-label="Library">
        <EdgeBlur edge="bottom" className="library-nav-blur" />
        {destinations.map(({ slug, title: name, icon: Icon }) => <a key={slug} href={`#/${slug}`} aria-current={destination?.slug === slug ? 'page' : undefined}>
          <Icon size={17} aria-hidden="true" /><span>{name}</span></a>)}
      </nav>
      <main id="main" className="workspace" ref={main} tabIndex={-1} key={page}>{section && destination ? <IndexView section={section} title={destination.title}
        query={queries[section]} clearQuery={() => { setQueries(current => ({ ...current, [section]: '' })); search.current?.focus(); }} />
        : destination?.slug === 'guide' ? <GuidePage migration={readingMigration} />
        : <section className="page-heading"><h1>Page not found</h1><a href="#/components">Return to components</a></section>}</main>
    </div></div>
    {entry && <PlaygroundDialog key={entry.slug} entry={entry} onClose={() => closePlayground(entry.section)} onReturnFocus={() => {
      if (currentRoute() !== `/${entry.section}`) return;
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
