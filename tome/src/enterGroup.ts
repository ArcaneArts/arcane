// Apply the entrance only to siblings present when this view opens. React keeps
// the callback stable on edits; a new view gets a new list via its key.
export function enterGroup(list: HTMLUListElement | null) {
  if (!list || list.hasAttribute('data-searching') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  Array.from(list.children).forEach((item, index) => {
    if (item instanceof HTMLElement) {
      item.style.setProperty('--arc-enter-order', String(index));
      item.classList.add('arc-enter');
      const finish = (event: AnimationEvent) => {
        if (event.target !== item || event.animationName !== 'arc-enter') return;
        item.classList.remove('arc-enter');
        item.removeEventListener('animationend', finish);
        item.removeEventListener('animationcancel', finish);
      };
      item.addEventListener('animationend', finish);
      item.addEventListener('animationcancel', finish);
    }
  });
}
