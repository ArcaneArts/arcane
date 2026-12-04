import { useEffect, useRef } from 'react';
import { BookMarked, BookOpen, ChevronRight, Layers3, PanelsTopLeft } from 'lucide-react';
import Markdown from 'react-markdown';
import { entries, plate } from './catalog/registry';
import { IndexView } from './IndexView';
import { DetailView } from './DetailView';
import { ThemeControl } from './ThemeControl';
import { useRoute } from './navigation';
import guide from '../GUIDE.md?raw';

const destinations = [{ slug: 'components', title: 'Components', icon: Layers3 }, { slug: 'screens', title: 'Screens', icon: PanelsTopLeft }, { slug: 'guide', title: 'Field guide', icon: BookOpen }] as const;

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
      main.current?.parentElement?.scrollTo(0, 0);
      window.scrollTo(0, 0);
      previous.current = path;
    }
  }, [path, title]);
  const links = destinations.map(({ slug, title: name, icon: Icon }) => <a key={slug} href={`#/${slug}`} aria-current={destination?.slug === slug ? (entry ? 'location' : 'page') : undefined}>
    <Icon size={17} strokeWidth={1.7} /><span>{name}</span></a>);
  return <div className="shell"><a className="skip" href="#main" onClick={event => { event.preventDefault(); main.current?.focus(); }}>Skip to content</a>
    <aside className="sidebar"><a className="brand" href="#/components"><img src="./tome.svg" alt="" /><span>Tome</span></a>
      <div className="side-group"><small className="micro">Library</small><nav aria-label="Library">{links}</nav></div>
      <div className="side-group jump"><small className="micro">{destination?.slug === 'screens' ? 'Screen' : 'Component'} index</small>
        <nav aria-label="Jump to specimen">{entries.filter(item => item.section === (destination?.slug === 'screens' ? 'screens' : 'components')).map(item =>
          <a key={item.slug} href={item.href} aria-current={entry === item ? 'page' : undefined}><span className="num">{plate(item.number)}</span>{item.title}</a>)}</nav></div>
    </aside>
    <div className="workspace"><header className="topbar"><div className="crumb"><BookMarked size={15} /><a href="#/components">Tome</a><ChevronRight size={12} />
      {entry && destination ? <><a href={`#/${destination.slug}`}>{destination.title}</a><ChevronRight size={12} /></> : null}<span>{title}</span></div><ThemeControl /></header>
      <main id="main" ref={main} tabIndex={-1} key={path}>{entry ? <DetailView entry={entry} /> : atIndex && destination.slug !== 'guide' ? <IndexView section={destination.slug} />
        : atIndex ? <><header className="detail-heading"><div className="eyebrow"><i />Tome manual</div><h1>Field guide<em>.</em></h1></header><div className="prose"><Markdown>{guide}</Markdown></div></>
        : <section className="detail-heading"><h1>Page not found</h1><a href="#/components">Return to the component index</a></section>}</main>
    </div><nav className="mobile-nav" aria-label="Library">{links}</nav></div>;
}
