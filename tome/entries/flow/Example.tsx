import { Flow, type FlowMode } from '@arcanearts/react';

export const modes = ['column', 'row', 'wrap', 'stack'] as const satisfies readonly FlowMode[];
export type Settings = { mode: FlowMode; gap: number };

export default function Example({ mode, gap }: Settings) {
  return <div className="flow-example" data-sample={mode}><Flow mode={mode} gap={gap}>
    {['Paper', 'Ink', 'Type', 'Proof'].map((name, index) => <span key={name} style={{ translate: mode === 'stack' ? `${index * 12}px ${index * 12}px` : undefined }}>{name}</span>)}
  </Flow></div>;
}
