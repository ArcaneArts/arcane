import { useId } from 'react';

export type SelectorOption<Value extends string = string> = { value: Value; label: string; description?: string; disabled?: boolean };
export type SelectorProps<Value extends string = string> = {
  label: string;
  options: readonly SelectorOption<Value>[];
  mode?: 'select' | 'cards';
  disabled?: boolean;
} & (
  | { allowNone: true; value: Value | null; onChange: (value: Value | null) => void; emptyLabel?: string }
  | { allowNone?: false; value: Value; onChange: (value: Value) => void }
);

export function Selector<Value extends string>(props: SelectorProps<Value>) {
  const { label, options, value, mode = 'select', disabled = false } = props;
  const id = useId();
  const selectedIndex = options.findIndex(option => option.value === value);
  const emptyLabel = props.allowNone ? props.emptyLabel ?? 'None' : undefined;
  if (mode === 'cards') return <fieldset className="arc-selector" disabled={disabled}>
    <legend>{label}</legend>
    <div className="arc-selector-cards">
      {props.allowNone && emptyLabel && <label className="arc-radio-card"><input type="radio" name={id} checked={value === null} onChange={() => props.onChange(null)} />{emptyLabel}</label>}
      {options.map(option => <label key={option.value} className="arc-radio-card">
        <input type="radio" name={id} checked={option.value === value} disabled={option.disabled} onChange={() => props.onChange(option.value)} />
        <span>{option.label}{option.description && <small>{option.description}</small>}</span>
      </label>)}
    </div>
  </fieldset>;

  return <label className="arc-selector" htmlFor={id}>{label}
    <select className="arc-control" id={id} value={selectedIndex} disabled={disabled} onChange={event => {
      const index = Number(event.target.value);
      const option = options[index];
      if (option) props.onChange(option.value);
      else if (props.allowNone) props.onChange(null);
    }}>
      {props.allowNone && <option value={-1}>{emptyLabel}</option>}
      {options.map((option, index) => <option value={index} disabled={option.disabled} key={option.value}>{option.label}</option>)}
    </select>
  </label>;
}
