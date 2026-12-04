import { CardCarousel, type CarouselSlide } from '@arcanearts/react';

export type Settings = { parallax: boolean; feather: number; count: number };
const proofs = [
  { title: 'Cover', tint: 'oklch(0.51 0.11 252)' },
  { title: 'Endpapers', tint: 'oklch(0.53 0.10 158)' },
  { title: 'Colophon', tint: 'oklch(0.49 0.08 293)' },
  { title: 'Binding', tint: 'oklch(0.50 0.09 38)' },
];

export default function Example({ parallax, feather, count }: Settings) {
  const slides: CarouselSlide[] = proofs.slice(0, count).map(({ title, tint }) => ({ id: title, content: <strong>{title}</strong>,
    artwork: <div style={{ background: `repeating-linear-gradient(125deg, ${tint} 0 18px, var(--arc-soft) 18px 27px, ${tint} 27px 34px)` }} /> }));
  return <div className="collection-specimen"><CardCarousel label="Print proofs" slides={slides} parallax={parallax} feather={feather} /></div>;
}
