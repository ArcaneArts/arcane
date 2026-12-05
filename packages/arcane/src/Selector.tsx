import { useId } from 'react';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';

export type SelectorOption<Value extends string = string> = { value: Value; label: string; description?: string; disabled?: boolean };
export type SelectorProps<Value extends string = string> = {
  label: string;
  options: readonly SelectorOption<Value>[];
  mode?: 'select' | 'cards' | 'segmented';
  disabled?: boolean;
  /** Keep the label for assistive technology and agents but don't draw it, for a toolbar where the options explain themselves. */
  hideLabel?: boolean;
} & (
  | { allowNone: true; value: Value | null; onChange: (value: Value | null) => void; emptyLabel?: string }
  | { allowNone?: false; value: Value; onChange: (value: Value) => void }
);

const noneValue = '';

export function Selector<Value extends string>(props: SelectorProps<Value>) {
  const { label, options, value, mode = 'select', disabled = false, hideLabel = false } = props;
  const labelClass = hideLabel ? 'arc-visually-hidden' : undefined;
  const id = useId();
  const selectedIndex = options.findIndex(option => option.value === value);
  const emptyLabel = props.allowNone ? props.emptyLabel ?? 'None' : undefined;

  function choose(next: string | null) {
    const option = options.find(item => item.value === next);
    if (option) props.onChange(option.value);
    else if (props.allowNone) props.onChange(null);
  }

  if (mode === 'segmented') return <div className="arc-selector" data-mode="segmented">
    <span id={`${id}-label`} className={hideLabel ? 'arc-visually-hidden' : 'arc-selector-label'}>{label}</span>
    <SegmentedControl className="arc-segmented" aria-labelledby={`${id}-label`} disabled={disabled}
      value={value ?? (props.allowNone ? noneValue : null)} onValueChange={choose}>
      <SegmentedControlIndicator className="arc-segmented-indicator" />
      {props.allowNone && emptyLabel && <SegmentedControlItem className="arc-segmented-item" value={noneValue}>{emptyLabel}</SegmentedControlItem>}
      {options.map(option => <SegmentedControlItem key={option.value} className="arc-segmented-item" value={option.value}
        disabled={option.disabled}>{option.label}</SegmentedControlItem>)}
    </SegmentedControl>
  </div>;

  if (mode === 'cards') return <fieldset className="arc-selector" disabled={disabled}>
    <legend className={labelClass}>{label}</legend>
    <div className="arc-selector-cards">
      {props.allowNone && emptyLabel && <label className="arc-radio-card"><input type="radio" name={id} checked={value === null} onChange={() => props.onChange(null)} />{emptyLabel}</label>}
      {options.map(option => <label key={option.value} className="arc-radio-card">
        <input type="radio" name={id} checked={option.value === value} disabled={option.disabled} onChange={() => props.onChange(option.value)} />
        <span>{option.label}{option.description && <small>{option.description}</small>}</span>
      </label>)}
    </div>
  </fieldset>;

  return <label className="arc-selector" htmlFor={id}><span className={labelClass}>{label}</span>
    <select className="arc-control" id={id} value={selectedIndex} disabled={disabled} onChange={event => {
      const index = Number(event.target.value);
      choose(options[index]?.value ?? null);
    }}>
      {props.allowNone && <option value={-1}>{emptyLabel}</option>}
      {options.map((option, index) => <option value={index} disabled={option.disabled} key={option.value}>{option.label}</option>)}
    </select>
  </label>;
}
