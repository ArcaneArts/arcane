import type { ReactNode } from 'react';

export type CycleButtonProps<Value extends string> = {
  label: string;
  values: readonly [Value, ...Value[]];
  value: NoInfer<Value>;
  onValueChange: (value: Value) => void;
  renderValue?: (value: Value) => ReactNode;
  variant?: 'solid' | 'soft' | 'outline';
  disabled?: boolean;
};

export function CycleButton<Value extends string>({ label, values, value, onValueChange,
  renderValue, variant = 'soft', disabled = false }: CycleButtonProps<Value>) {
  const next = values[(values.indexOf(value) + 1) % values.length] ?? values[0];
  return <button type="button" className="arc-cycle" data-variant={variant} disabled={disabled}
    aria-label={`${label}: ${value}. Next: ${next}`} onClick={() => onValueChange(next)}>
    {renderValue ? renderValue(value) : value}
  </button>;
}
