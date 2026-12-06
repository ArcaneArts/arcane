import { useId } from 'react';
import { Slider as Primitive } from 'radix-ui';

export type SliderProps = {
  label: string; value: number; onChange: (value: number) => void;
  min?: number; max?: number; step?: number; disabled?: boolean; formatValue?: (value: number) => string;
};

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, disabled, formatValue }: SliderProps) {
  const id = useId();
  const display = formatValue ? formatValue(value) : String(value);
  return <div className="arc-slider">
    <div className="arc-slider-label"><span id={id}>{label}</span><span aria-hidden="true">{display}</span></div>
    <Primitive.Root className="arc-slider-control" value={[value]} min={min} max={max} step={step} disabled={disabled}
      onValueChange={([next]) => { if (next !== undefined) onChange(next); }}>
      <Primitive.Track className="arc-slider-track"><Primitive.Range /></Primitive.Track>
      <Primitive.Thumb className="arc-slider-thumb" aria-labelledby={id} aria-valuetext={display} />
    </Primitive.Root>
  </div>;
}
