import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';

export type CarouselSlide = { id: string; content: ReactNode; artwork?: ReactNode };
export type CardCarouselProps = {
  label: string;
  slides: readonly CarouselSlide[];
  parallax?: boolean;
  feather?: number;
};

export function CardCarousel({ label, slides, parallax = false, feather = 20 }: CardCarouselProps) {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const last = slides.length - 1;

  function offset(element: Element, viewport: Element) {
    const item = element.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    return getComputedStyle(viewport).direction === 'rtl' ? item.right - bounds.right : item.left - bounds.left;
  }

  function measure() {
    const element = track.current;
    if (!element) return;
    let nearest = 0;
    let distance = Infinity;
    Array.from(element.children).forEach((child, index) => {
      const relative = offset(child, element);
      if (Math.abs(relative) < distance) { distance = Math.abs(relative); nearest = index; }
      if (parallax && child instanceof HTMLElement) {
        child.style.setProperty('--arc-slide-offset', `${Math.max(-14, Math.min(14, -relative * .09))}px`);
      }
    });
    setActive(nearest);
  }

  function go(index: number) {
    const viewport = track.current;
    const slide = viewport?.children[Math.max(0, Math.min(last, index))];
    if (!viewport || !slide) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    viewport.scrollBy({ left: offset(slide, viewport), behavior });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [slides.length, parallax]);

  return <section className="arc-carousel" aria-label={label} aria-roledescription="carousel" data-parallax={parallax}
    data-start={active === 0} data-end={active >= last} style={{ '--arc-carousel-feather': `${feather}px` } as CSSProperties}>
    <ol className="arc-carousel-track" ref={track} tabIndex={0} aria-label="Slides" onScroll={measure} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      const direction = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
      const index = event.key === 'ArrowLeft' ? active - direction : event.key === 'ArrowRight' ? active + direction :
        event.key === 'Home' ? 0 : event.key === 'End' ? last : null;
      if (index !== null) { event.preventDefault(); go(index); }
    }}>
      {slides.map((slide, index) => <li key={slide.id} className="arc-carousel-slide" aria-current={active === index || undefined}>
        {slide.artwork && <div className="arc-carousel-art" aria-hidden="true">{slide.artwork}</div>}
        <div className="arc-carousel-copy">{slide.content}</div>
      </li>)}
    </ol>
    {slides.length > 1 && <div className="arc-carousel-controls">
      <ActionButton label="Previous slide" aria-disabled={active === 0} icon="←" iconOnly onClick={() => go(active - 1)} />
      <span role="status">{active + 1} / {slides.length}</span>
      <ActionButton label="Next slide" aria-disabled={active >= last} icon="→" iconOnly onClick={() => go(active + 1)} />
    </div>}
  </section>;
}
