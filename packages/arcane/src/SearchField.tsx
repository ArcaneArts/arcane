import { useRef, useState } from 'react';

export type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (query: string) => void;
  onSearch?: (query: string) => void;
  placeholder?: string;
  mode?: 'inline' | 'expandable';
};

export function SearchField({ label, value, onChange, onSearch, placeholder = label, mode = 'inline' }: SearchFieldProps) {
  const [expanded, setExpanded] = useState(false);
  const opening = useRef(false);
  const restoring = useRef(false);
  const collapsible = mode === 'expandable';
  if (collapsible && !expanded && !value) return <button type="button" className="arc-action" ref={button => {
    if (button && restoring.current) { restoring.current = false; button.focus(); }
  }} onClick={() => { opening.current = true; setExpanded(true); }}>{label}</button>;

  return <div role="search" aria-label={label} className="arc-search" data-arc-escape-local={collapsible || value ? '' : undefined}>
    <input className="arc-control" type="search" aria-label={label} placeholder={placeholder} value={value}
      ref={node => { if (node && opening.current) { opening.current = false; node.focus(); } }}
      onChange={event => onChange(event.target.value)} onKeyDown={event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter' && onSearch) { event.preventDefault(); onSearch(value); }
        if (event.key !== 'Escape') return;
        if (value) { event.preventDefault(); onChange(''); }
        else if (collapsible) { event.preventDefault(); restoring.current = true; setExpanded(false); }
      }} />
    {value && <button type="button" className="arc-action" aria-label={`Clear ${label}`} onClick={event => {
      event.currentTarget.parentElement?.querySelector('input')?.focus();
      onChange('');
    }}>Clear</button>}
  </div>;
}
