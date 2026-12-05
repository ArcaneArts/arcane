import { ParameterField } from '@arcanearts/react';
import { GalleryHorizontal } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Card Carousel', section: 'components', category: 'Collections', icon: GalleryHorizontal,
  description: 'Swipe or step through cards with optional artwork parallax.', Example,
  defaults: { parallax: true, feather: 20, count: 4 },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Artwork parallax" value={settings.parallax} onChange={parallax => change({ parallax })} />
    <ParameterField kind="range" label="Feather (px)" value={settings.feather} min={0} max={40} step={1} onChange={feather => change({ feather })} />
    <ParameterField kind="range" label="Slides" value={settings.count} min={1} max={4} step={1} onChange={count => change({ count })} />
  </>,
  thumbnail: () => <div className="carousel-thumbnail"><span>Cover</span><span>Endpapers</span><span>Colophon</span></div>,
});
