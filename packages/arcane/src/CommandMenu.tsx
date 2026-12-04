import { useEffect, useId, useRef, useState } from 'react';
import { AdaptiveDialog, type AdaptiveDialogProps } from './AdaptiveDialog';

export type CommandMenuItem = { id: string; label: string; keywords?: readonly string[]; disabled?: boolean };
export type CommandMenuProps = Pick<AdaptiveDialogProps, 'open' | 'onOpenChange' | 'title' | 'description' | 'trigger'> & {
  items: readonly CommandMenuItem[];
  onSelect: (id: string) => void;
  searchLabel?: string;
  initialQuery?: string;
};

export function CommandMenu({ items, onSelect, searchLabel = 'Search commands', initialQuery = '', ...dialog }: CommandMenuProps) {
  const input = useRef<HTMLInputElement>(null);
  return <AdaptiveDialog {...dialog} initialFocus={input}>
    <CommandList {...{ items, searchLabel, initialQuery, input }} onSelect={id => { dialog.onOpenChange(false); onSelect(id); }} />
  </AdaptiveDialog>;
}

function CommandList({ items, onSelect, searchLabel, initialQuery, input }: Required<Pick<CommandMenuProps,
  'items' | 'onSelect' | 'searchLabel' | 'initialQuery'>> & { input: React.RefObject<HTMLInputElement | null> }) {
  const [query, setQuery] = useState(initialQuery);
  const [requested, setRequested] = useState<string>();
  const listId = useId();
  const terms = query.trim().toLowerCase().split(/\s+/);
  const filtered = items.filter(item => {
    const haystack = [item.label, ...item.keywords ?? []].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  const enabled = filtered.filter(item => !item.disabled);
  const active = enabled.find(item => item.id === requested) ?? enabled[0];
  const activeNode = useRef<HTMLLIElement>(null);
  useEffect(() => { activeNode.current?.scrollIntoView({ block: 'nearest' }); }, [active?.id]);

  return <div className="arc-command">
    <input ref={input} className="arc-control" role="combobox" aria-label={searchLabel} placeholder={searchLabel}
      aria-expanded="true" aria-controls={listId} aria-autocomplete="list" aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
      value={query} onChange={event => { setQuery(event.target.value); setRequested(undefined); }} onKeyDown={event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter') { event.preventDefault(); if (active) onSelect(active.id); }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          const index = active ? enabled.indexOf(active) : 0;
          const offset = event.key === 'ArrowDown' ? 1 : -1;
          setRequested(enabled[(index + offset + enabled.length) % enabled.length]?.id);
        }
      }} />
    {filtered.length === 0 && <p role="status">No matching commands.</p>}
    <ul id={listId} role="listbox" aria-label={searchLabel}>
      {filtered.map(item => <li key={item.id} id={`${listId}-${item.id}`} ref={item.id === active?.id ? activeNode : undefined}
        role="option" aria-selected={item.id === active?.id} aria-disabled={item.disabled || undefined}
        onMouseDown={event => event.preventDefault()} onClick={() => { if (!item.disabled) onSelect(item.id); }}>{item.label}</li>)}
    </ul>
  </div>;
}
