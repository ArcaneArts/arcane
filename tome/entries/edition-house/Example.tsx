import { useState } from 'react';
import { AdaptiveNavigation, ListTile, type SidebarItem } from '@arcanearts/react';
import { BookOpen, Layers, Leaf, Map, Users } from 'lucide-react';
import './edition-house.css';

export type Settings = { rail: boolean };
const editions = [
  { id: 'atlas', label: 'Tidal atlas', icon: <Map size={18} />, byline: 'Mara Lin · Field surveys',
    summary: 'Six low-water walks across the estuary, recorded in ink and contour lines.',
    plates: ['The approach', 'Salt marsh', 'Sounding lines'], credits: ['Mara Lin — drawings', 'Ada Okafor — cartography'] },
  { id: 'almanac', label: 'Orchard almanac', icon: <Leaf size={18} />, byline: 'Elena Ruiz · Seasonal studies',
    summary: 'An orchard through four seasons, from the first graft to the last harvest.',
    plates: ['Dormant wood', 'First blossom', 'Harvest rows'], credits: ['Elena Ruiz — field notes', 'Theo Park — photography'] },
];
const sections: SidebarItem[] = editions.map(edition => ({ ...edition, children: [
  { id: edition.id + '-plates', label: 'Plates', icon: <Layers size={17} /> },
  { id: edition.id + '-credits', label: 'Contributors', icon: <Users size={17} /> },
] }));

export default function Example({ rail }: Settings) {
  const [page, navigate] = useState('atlas');
  const [editionId, section] = page.split('-');
  const edition = editions.find(item => item.id === editionId) ?? editions[0]!;
  return <div className="edition-house"><AdaptiveNavigation label="Editions" title="Edition house"
    items={sections} activeId={page} onNavigate={navigate} wide={rail ? 'rail' : 'sidebar'}>
    {section ? <section className="edition-leaf">
      <p>{edition.label}</p>
      <h3>{section === 'plates' ? 'Plates' : 'Contributors'}</h3>
      <ul>{(section === 'plates' ? edition.plates : edition.credits).map((title, index) =>
        <li key={title}><ListTile title={title} leading={section === 'plates' ?
          <span className="edition-swatch" data-cover={edition.id} style={{ backgroundPositionX: index * 27 + 'px' }} /> : <BookOpen size={16} />} /></li>)}</ul>
    </section> : <article className="edition-hero" data-cover={edition.id}>
      <div className="edition-art" aria-hidden="true" />
      <div className="edition-story"><p>{edition.byline}</p><h3>{edition.label}</h3><p>{edition.summary}</p></div>
    </article>}
  </AdaptiveNavigation></div>;
}
