import { useState } from 'react';
import { FilePicker } from '@arcanearts/react';

export type Settings = { format: 'PDF' | 'image' };
export default function Example({ format }: Settings) {
  const [file, setFile] = useState<File | null>(null);
  return <FilePicker label="Revised proof" accept={format === 'PDF' ? '.pdf' : 'image/*'} maxBytes={1024 * 1024}
    value={file} onChange={setFile} />;
}
