import { useState, type ComponentType, type ReactNode } from 'react';
import { ParameterField } from '@arcanearts/react';
import { RotateCcw, type LucideIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { PreviewSurface } from './PreviewSurface';

export type Section = 'components' | 'screens';
type Meta = {
  title: string; description: string; section: Section; category: string;
  icon: LucideIcon;
};

export function defineEntry<Settings extends object>(spec: Meta & {
  defaults: Settings;
  Example: ComponentType<NoInfer<Settings>>;
  thumbnail?: ComponentType;
  fields: (settings: Settings, change: (patch: Partial<Settings>) => void) => ReactNode;
}) {
  const { Example, defaults } = spec;
  function Thumbnail() {
    return <Example {...defaults} />;
  }
  function Playground() {
    const [settings, setSettings] = useState(defaults);
    const [revision, reset] = useState(0);
    return <div className="bench" data-section={spec.section}>
      <PreviewSurface label={`${spec.title} preview`}>
        <Example key={revision} {...settings} />
      </PreviewSurface>
      <aside className="parameters" aria-label="Parameters" data-agent-hidden>
        <header><h3>Parameters</h3>
          <Button type="button" variant="ghost" size="sm" aria-label="Reset parameters and preview" onClick={() => {
            setSettings(defaults); reset(current => current + 1);
          }}><RotateCcw size={14} />Reset</Button></header>
        {spec.fields(settings, patch => setSettings(current => ({ ...current, ...patch })))}
      </aside>
    </div>;
  }
  return { title: spec.title, description: spec.description, section: spec.section,
    category: spec.category, icon: spec.icon, Thumbnail: spec.thumbnail ?? Thumbnail, Playground };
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
