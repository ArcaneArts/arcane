import { useRef, useState } from 'react';
import { createInputController, Input, InputClear, InputGroup } from '@ui-sdk/react/input';

export type SearchFieldProps = {
  label: string;
  value: string;
  onChange: (query: string) => void;
  onSearch?: (query: string) => void;
  placeholder?: string;
  mode?: 'inline' | 'expandable';
};

/** A labeled search box. UI SDK's Input group owns typing, the clear button and Escape-to-clear. */
export function SearchField({ label, value, onChange, onSearch, placeholder = label, mode = 'inline' }: SearchFieldProps) {
  const [expanded, setExpanded] = useState(false);
  const [field] = useState(createInputController);
  const opening = useRef(false);
  const restoring = useRef(false);
  const collapsible = mode === 'expandable';
  if (collapsible && !expanded && !value) return <button type="button" className="arc-action" ref={button => {
    if (button && restoring.current) { restoring.current = false; button.focus(); }
  }} onClick={() => { opening.current = true; setExpanded(true); }}><SearchGlyph />{label}</button>;

  return <div role="search" aria-label={label} className="arc-search" data-arc-escape-local={collapsible || value ? '' : undefined}>
    <InputGroup className="arc-search-group">
      <SearchGlyph />
      <Input className="arc-search-input" type="search" aria-label={label} placeholder={placeholder} value={value} controller={field}
        ref={(node: HTMLInputElement | null) => { if (node && opening.current) { opening.current = false; node.focus(); } }}
        onValueChange={onChange} onKeyDown={event => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === 'Enter' && onSearch) { event.preventDefault(); onSearch(value); }
          if (event.key !== 'Escape') return;
          // A Radix dialog marks every Escape as handled before the field sees it, so the SDK's own
          // Escape-to-clear skips it. Clear through the SDK controller so the change keeps its usual path.
          if (value && event.defaultPrevented) field.clear();
          else if (!value && collapsible) { event.preventDefault(); restoring.current = true; setExpanded(false); }
        }} />
      <InputClear className="arc-search-clear" aria-label={`Clear ${label}`}>
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </InputClear>
    </InputGroup>
  </div>;
}

function SearchGlyph() {
  return <svg className="arc-search-glyph" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" />
  </svg>;
}
