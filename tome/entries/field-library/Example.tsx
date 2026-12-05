import { useRef, useState } from 'react';
import { AdaptiveDialog, AdaptiveNavigation, Button, EmptyState, ListTile, SearchField } from '@arcanearts/react';
import { Bookmark, Clock3, Library } from 'lucide-react';
import { enterGroup } from '@arcanearts/react/motion';

export type Settings = { authors: boolean };
const books = [
  { title: 'Tidal marks', author: 'Mara Lin', subject: 'Coastal survey', note: 'A record of the tide line along six breakwaters. The plates pair low-water sketches with the same view after the tide turns.' },
  { title: 'Night windows', author: 'Theo Park', subject: 'Photography', note: 'After dusk, shop windows turn into double exposures. These contact sheets trace one street across twelve winter evenings.' },
  { title: 'Walking lines', author: 'Ada Okafor', subject: 'Cartography', note: 'Footpaths shorten, split and rejoin. Hand-drawn maps follow the shortcuts that street plans leave out.' },
  { title: 'Orchard ledger', author: 'Elena Ruiz', subject: 'Botany', note: 'A grower’s annotated pruning diagrams follow the same apple trees from dormancy to harvest.' },
  { title: 'Borrowed light', author: 'Theo Park', subject: 'Photography', note: 'North-facing rooms photographed on overcast mornings, with exposure notes beside each plate.' },
  { title: 'River letters', author: 'Mara Lin', subject: 'Hydrology', note: 'Sediment samples and letters from the riverbank document a channel changing course.' },
  { title: 'Signal flags', author: 'Ada Okafor', subject: 'Wayfinding', note: 'Pilot flags, painted gates and harbour signs collected from working docks.' },
  { title: 'Seed index', author: 'Elena Ruiz', subject: 'Botany', note: 'Drawings at actual size compare how wind, fur and water carry seeds.' },
  { title: 'Long shadows', author: 'Theo Park', subject: 'Photography', note: 'Paired exposures mark the length of the day on the same staircase over one year.' },
  { title: 'Shore roads', author: 'Mara Lin', subject: 'Travel', note: 'A walking journal follows old service roads between weather stations.' },
  { title: 'Paper towns', author: 'Ada Okafor', subject: 'Cartography', note: 'Folded plans reveal settlements redrawn as rail lines and quarries expanded.' },
  { title: 'Fern house', author: 'Elena Ruiz', subject: 'Botany', note: 'A glasshouse inventory records the humidity, light and soil of each bed.' },
];
const shelves = [
  { id: 'browse', label: 'Browse', icon: <Library size={18} /> },
  { id: 'saved', label: 'Saved', icon: <Bookmark size={18} /> },
  { id: 'recent', label: 'Recent', icon: <Clock3 size={18} /> },
] as const;

export default function Example({ authors }: Settings) {
  const [shelf, setShelf] = useState<typeof shelves[number]>(shelves[0]);
  const [saved, setSaved] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [book, setBook] = useState<typeof books[number]>();
  const [open, setOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const collection = shelf.id === 'recent' ? recent.flatMap(title => books.filter(item => item.title === title))
    : shelf.id === 'saved' ? books.filter(item => saved.includes(item.title)) : books;
  const visible = collection.filter(item => [item.title, item.author, item.subject].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <div className="navigation-scene"><AdaptiveNavigation title="Field Library" label="Library shelves"
    items={shelves} activeId={shelf.id} onNavigate={id => {
      const next = shelves.find(item => item.id === id);
      if (next) { setShelf(next); setQuery(''); }
    }} actions={<SearchField mode="expandable" label="Find a book" value={query} onChange={setQuery} />}>
    <div className="scene-content"><h3 ref={heading} tabIndex={-1}>{shelf.id === 'browse' ? 'Field editions' : shelf.label}</h3>
      {visible.length ? <ul className="example-rows" key={shelf.id} ref={enterGroup} data-searching={query ? '' : undefined}>
        {visible.map(item => <li key={item.title}><ListTile title={item.title} description={authors ? item.author : item.subject}
          leading={<span aria-hidden="true" className="field-cover" data-subject={item.subject} />}
          trailing={saved.includes(item.title) && <Bookmark aria-label="Saved" size={15} />}
          mode="action" popup="dialog" onPress={() => {
            setBook(item); setOpen(true); setRecent(prev => [item.title, ...prev.filter(title => title !== item.title)]);
          }} /></li>)}
      </ul> : <EmptyState title={query ? 'No matching editions' : shelf.id === 'recent' ? 'No recent editions' : 'No saved editions'}
        description={query ? 'Try a title, author or subject.' : 'Open an edition from Browse.'} />}
    </div>
  </AdaptiveNavigation>
    {book && <AdaptiveDialog title={book.title} description={book.author + ' · ' + book.subject} open={open} onOpenChange={setOpen} returnFocus={heading}
      footer={<Button label={saved.includes(book.title) ? 'Remove from Saved' : 'Save edition'} icon={<Bookmark size={16} />} variant="solid"
        onClick={() => setSaved(prev => prev.includes(book.title) ? prev.filter(title => title !== book.title) : [...prev, book.title])} />}>
      <p className="example-body">{book.note}</p>
    </AdaptiveDialog>}
  </div>;
}
