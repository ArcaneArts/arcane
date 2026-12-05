import { useLayoutEffect } from 'react';

/** Set edge state on the element that contains both the bars and their content. */
export function useScrollEdges(host: HTMLElement | null, documentScroll = false) {
  useLayoutEffect(() => {
    const pane = documentScroll ? document.scrollingElement : host;
    if (!host || !pane) return;
    const target = documentScroll ? window : pane;
    function measure() {
      if (!host || !pane) return;
      host.toggleAttribute('data-content-above', pane.scrollTop > 0);
      host.toggleAttribute('data-content-below', pane.scrollHeight - pane.clientHeight - pane.scrollTop > 1);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    for (const child of host.children) observer.observe(child);
    target.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      target.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [host, documentScroll]);
}
