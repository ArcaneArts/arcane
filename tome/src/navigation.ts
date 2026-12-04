import { useSyncExternalStore } from 'react';
import type { Section } from './catalog/model';

const routeChanged = 'tome:routechange';

function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify);
  window.addEventListener(routeChanged, notify);
  return () => {
    window.removeEventListener('hashchange', notify);
    window.removeEventListener(routeChanged, notify);
  };
}

export function openPlayground(entry: { section: Section; href: string }) {
  history.pushState({ tomeCatalog: entry.section }, '', entry.href);
  window.dispatchEvent(new Event(routeChanged));
}

export function closePlayground(section: Section) {
  const state: unknown = history.state;
  if (state && typeof state === 'object' && 'tomeCatalog' in state && state.tomeCatalog === section) {
    history.back();
    return;
  }
  history.replaceState(null, '', `#/${section}`);
  window.dispatchEvent(new Event(routeChanged));
}

export function currentRoute() {
  return location.hash.slice(1) || '/components';
}

export function useRoute() {
  return useSyncExternalStore(subscribe, currentRoute);
}
