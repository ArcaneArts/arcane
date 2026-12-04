import { useLayoutEffect, useRef, useState } from 'react';

export type EditableTextProps = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  readOnly?: boolean;
};

export function EditableText({ value, onChange, label, placeholder = 'Add text', multiline = false, readOnly = false }: EditableTextProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const editing = draft !== null && !readOnly;
  const trigger = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);
  useLayoutEffect(() => {
    if (!editing && wasEditing.current) trigger.current?.focus({ preventScroll: true });
    wasEditing.current = editing;
  }, [editing]);

  function finish(save: boolean) {
    if (save && draft !== null && draft !== value) onChange(draft);
    setDraft(null);
  }

  if (readOnly) return <span className="arc-editable-value">{value || placeholder}</span>;
  if (!editing) return <button type="button" className="arc-action arc-editable-trigger" ref={trigger} onClick={() => setDraft(value)} aria-label={`Edit ${label}: ${value || placeholder}`}>
    <span>{value || placeholder}</span><span className="arc-editable-hint">Edit</span>
  </button>;

  const inputProps = {
    'aria-label': label,
    className: 'arc-control',
    value: draft ?? '',
    ref: focusInput,
  };
  return <div className="arc-editable" data-arc-escape-local onKeyDown={event => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') { event.preventDefault(); finish(false); }
    if (event.key === 'Enter' && event.target instanceof HTMLInputElement) { event.preventDefault(); finish(true); }
  }}>
    {multiline ? <textarea {...inputProps} onChange={event => setDraft(event.target.value)} /> : <input {...inputProps} onChange={event => setDraft(event.target.value)} />}
    <div className="arc-editable-actions"><button className="arc-action" type="button" onClick={() => finish(true)}>Save</button>
      <button className="arc-action" type="button" onClick={() => finish(false)}>Cancel</button></div>
  </div>;
}

function focusInput(element: HTMLInputElement | HTMLTextAreaElement | null) {
  if (!element) return;
  element.focus({ preventScroll: true });
  element.select();
}
