import { useId } from 'react';

type Control =
  | { kind: 'range'; value: number; min: number; max: number; step?: number; onChange: (value: number) => void }
  | { kind: 'toggle'; value: boolean; onChange: (value: boolean) => void }
  | { kind: 'text'; value: string; onChange: (value: string) => void }
  | { kind: 'select'; value: string; choices: readonly string[]; onChange: (value: string) => void };

export type ParameterFieldProps = { label: string } & Control;

export function ParameterField(props: ParameterFieldProps) {
  const id = useId();
  const control = () => {
    switch (props.kind) {
      case 'range': return <input id={id} type="range" min={props.min} max={props.max} step={props.step}
        value={props.value} onChange={event => props.onChange(event.currentTarget.valueAsNumber)} />;
      case 'toggle': return <input id={id} type="checkbox" role="switch" checked={props.value}
        onChange={event => props.onChange(event.currentTarget.checked)} />;
      case 'text': return <input id={id} type="text" value={props.value} onChange={event => props.onChange(event.target.value)} />;
      case 'select': return <select id={id} value={props.value} onChange={event => props.onChange(event.target.value)}>
        {props.choices.map(choice => <option key={choice}>{choice}</option>)}
      </select>;
    }
  };
  return <div className="arc-field" data-kind={props.kind}>
    <label htmlFor={id}>{props.label}</label>
    {props.kind === 'range' && <output htmlFor={id}>{props.value}</output>}
    {control()}
  </div>;
}
