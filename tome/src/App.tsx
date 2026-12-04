import { useEffect, useRef } from 'react';
import { BookOpen, ChevronRight, Component, PanelsTopLeft } from 'lucide-react';
import Markdown from 'react-markdown';
import { entries } from './catalog/registry';
import { IndexView } from './IndexView';
import { DetailView } from './DetailView';
import { ThemeControl } from './ThemeControl';
import { useRoute } from './navigation';
import guide from '../GUIDE.md?raw';

const destinations = [
  { slug: 'components', title: 'Components', icon: Component },
  { slug: 'screens', title: 'Screens', icon: PanelsTopLeft },
  { slug: 'guide', title: 'Field guide', icon: BookOpen },
] as const;

export default function App() {
  const path = useRoute();
  const destination = destinations.find(item => path === `/${item.slug}` || path.startsWith(`/${item.slug}/`));
  const entry = entries.find(item => item.href === `#${path}`);
  const atIndex = destination && path === `/${destination.slug}`;
  const title = entry?.title ?? (atIndex ? destination.title : 'Not found');
  const main = useRef<HTMLElement>(null);
  const previous = useRef(path);
  useEffect(() => {
    document.title = `${title} · Tome`;
    if (previous.current !== path) {
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      previous.current = path;
    }
  }, [path, title]);
  const links = destinations.map(({ slug, title: name, icon: Icon }) => <a key={slug} href={`#/${slug}`} aria-current={destination?.slug === slug ? (entry ? 'location' : 'page') : undefined}>
    <Icon size={17} /><span>{name}</span></a>);
  return <div className="shell"><a className="skip" href="#main" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
    <aside className="sidebar"><a className="brand" href="#/components"><img src="./tome.svg" alt="" />Tome</a>
      <div className="side-group"><h2>Library</h2><nav aria-label="Library">{links}</nav></div>
      <div className="side-group"><h2>Screen demos</h2><nav aria-label="Screen demos">{entries.filter(item => item.section === 'screens').map(item =>
        <a key={item.slug} href={item.href} aria-current={entry === item ? 'page' : undefined}><item.icon size={16} />{item.title}</a>)}</nav></div>
    </aside>
    <div className="workspace"><header className="topbar"><nav aria-label="Breadcrumb"><a href="#/components" className="crumb-home"><img src="./tome.svg" alt="" />Tome</a><ChevronRight size={13} />
      {entry && destination && <><a href={`#/${destination.slug}`}>{destination.title}</a><ChevronRight size={13} /></>}<span aria-current="page">{title}</span></nav><ThemeControl /></header>
      <main id="main" ref={main} tabIndex={-1} key={path}>{entry ? <DetailView entry={entry} /> : atIndex && destination.slug !== 'guide' ? <IndexView section={destination.slug} />
        : atIndex ? <><header className="page-heading"><h1>Field guide</h1></header><div className="prose"><Markdown>{guide}</Markdown></div></>
        : <section className="page-heading"><h1>Page not found</h1><a href="#/components">Return to components</a></section>}</main>
    </div><nav className="mobile-nav" aria-label="Library">{links}</nav></div>;
}
