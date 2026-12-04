import { useState } from 'react';
import { ActionButton, ScreenLayout } from '@arcanearts/react';
import { ArrowLeft } from 'lucide-react';

export const modes = ['scroll', 'fill'] as const;
export type Settings = { mode: typeof modes[number]; footer: boolean; sidebar: boolean; tint: number };
const stages = ['Typesetting', 'Proofing', 'Registration', 'Color separation', 'Binding', 'Packing', 'Dispatch'];

export default function Example({ mode, footer, sidebar, tint }: Settings) {
  const [stage, setStage] = useState(0);
  return <div className="screen-specimen">
    <ScreenLayout label="Production schedule" mode={mode} tint={tint}
      sidebar={sidebar ? <aside className="screen-specimen-side">Edition 04</aside> : undefined}
      header={<div className="screen-specimen-bar"><ActionButton label="Previous stage" icon={<ArrowLeft size={16} />} iconOnly
        disabled={stage === 0} onClick={() => setStage(stage - 1)} /><strong>Production schedule</strong></div>}
      footer={footer ? <div className="screen-specimen-bar"><span>{stage + 1} of {stages.length}</span>
        <ActionButton label="Next stage" disabled={stage === stages.length - 1} onClick={() => setStage(stage + 1)} /></div> : undefined}>
      {mode === 'scroll' ? <ol className="screen-specimen-rows">{stages.map((name, index) =>
        <li key={name} aria-current={index === stage ? 'step' : undefined}>{String(index + 1).padStart(2, '0')} · {name}</li>)}</ol>
        : <div className="screen-specimen-fill"><h3>{stages[stage]}</h3><p>Stage {stage + 1} of {stages.length}</p></div>}
    </ScreenLayout>
  </div>;
}
