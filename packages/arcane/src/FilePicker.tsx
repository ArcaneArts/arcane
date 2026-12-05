import { useId, useState } from 'react';
import { Button } from './Button';
import { InlineAlert } from './InlineAlert';

export type FilePickerProps = {
  label: string; value: File | null; onChange: (file: File | null) => void;
  accept?: string; maxBytes?: number;
};

function accepts(file: File, accept: string) {
  const types = accept.toLowerCase().split(',').map(type => type.trim()).filter(Boolean);
  return !types.length || types.some(type => {
    if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith('/*')) return file.type.toLowerCase().startsWith(type.slice(0, -1));
    return file.type.toLowerCase() === type;
  });
}

export function FilePicker({ label, value, onChange, accept = '', maxBytes }: FilePickerProps) {
  const id = useId();
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const limit = maxBytes === undefined ? '' : new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(maxBytes / 1024) + ' KiB';
  function choose(files: FileList | null) {
    const file = files?.item(0);
    if (!files || !file) return;
    if (files.length > 1) setError('Choose one file at a time.');
    else if (!accepts(file, accept)) setError('Choose a file matching ' + accept + '.');
    else if (maxBytes !== undefined && file.size > maxBytes) setError('Choose a file of ' + limit + ' or smaller.');
    else { setError(''); onChange(file); }
  }
  return <div className="arc-file-picker">
    <label className="arc-dropzone" data-over={over} onDragOver={event => { event.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)} onDrop={event => { event.preventDefault(); setOver(false); choose(event.dataTransfer.files); }}>
      <strong>{label}</strong><span id={id}>Choose or drop one file{accept && ' · ' + accept}{limit && ' · Up to ' + limit}</span>
      <input type="file" aria-label={label} aria-describedby={id} accept={accept || undefined} onChange={event => {
        choose(event.currentTarget.files);
        event.currentTarget.value = '';
      }} />
    </label>
    {value && <div className="arc-file-selected"><span>{value.name}</span><Button label="Remove file" onClick={() => { setError(''); onChange(null); }} /></div>}
    {error && <InlineAlert tone="error" announcement="assertive">{error}</InlineAlert>}
  </div>;
}
