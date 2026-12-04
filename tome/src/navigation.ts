import { useSyncExternalStore } from 'react';

function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
}
export function useRoute() {
  return useSyncExternalStore(subscribe, () => location.hash.slice(1) || '/components');
}
