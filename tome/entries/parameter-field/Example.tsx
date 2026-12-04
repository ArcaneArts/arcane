import { useState } from 'react';
import { ParameterField } from '@arcanearts/react';

export const kinds = ['range', 'toggle', 'text', 'select'] as const;
export type Settings = { kind: typeof kinds[number]; label: string };

export default function Example({ kind, label }: Settings) {
  const [size, setSize] = useState(16);
  const [enabled, setEnabled] = useState(true);
  const [text, setText] = useState('16px');
  const [preset, setPreset] = useState('Medium');
  const name = label || 'Parameter';
  return <div className="field-example">{kind === 'range' ? <ParameterField kind="range" label={name} value={size} min={8} max={32} onChange={setSize} />
    : kind === 'toggle' ? <ParameterField kind="toggle" label={name} value={enabled} onChange={setEnabled} />
    : kind === 'text' ? <ParameterField kind="text" label={name} value={text} onChange={setText} />
    : <ParameterField kind="select" label={name} value={preset} choices={['Small', 'Medium', 'Large']} onChange={setPreset} />}</div>;
}
