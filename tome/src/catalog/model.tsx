import { useState, type ComponentType, type ReactNode } from 'react';
import { ParameterField, SpecimenFrame, type Paper } from '@arcanearts/react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';

export type Section = 'components' | 'screens';
type Meta = {
  title: string; description: string; section: Section; category: string;
  number: number; paper: Paper;
};

export function defineEntry<Settings extends object>(spec: Meta & {
  defaults: Settings;
  Example: ComponentType<NoInfer<Settings>>;
  fields: (settings: Settings, change: (patch: Partial<Settings>) => void) => ReactNode;
}) {
  const { Example, defaults } = spec;
  function Preview() { return <Example {...defaults} />; }
  function Playground() {
    const [settings, setSettings] = useState(defaults);
    const [revision, reset] = useState(0);
    return <div className="bench" data-section={spec.section}>
      <SpecimenFrame paper={spec.paper} label={`${spec.title} preview`}>
        <Example key={revision} {...settings} />
      </SpecimenFrame>
      <aside className="parameters" aria-label="Parameters">
        <header><h2><SlidersHorizontal size={16} /> Parameters</h2>
          <button type="button" className="icon-action" aria-label="Reset parameters and preview" title="Reset" onClick={() => {
            setSettings(defaults); reset(current => current + 1);
          }}><RotateCcw size={15} /></button></header>
        {spec.fields(settings, patch => setSettings(current => ({ ...current, ...patch })))}
      </aside>
    </div>;
  }
  return { title: spec.title, description: spec.description, section: spec.section,
    category: spec.category, number: spec.number, paper: spec.paper, Preview, Playground };
}

export function Choice<Value extends string>({ label, value, choices, onChange }: {
  label: string; value: Value; choices: readonly Value[]; onChange: (value: Value) => void;
}) {
  return <ParameterField kind="select" label={label} value={value} choices={choices} onChange={text => {
    const selected = choices.find(choice => choice === text);
    if (selected !== undefined) onChange(selected);
  }} />;
}

export type Spec = ReturnType<typeof defineEntry>;
