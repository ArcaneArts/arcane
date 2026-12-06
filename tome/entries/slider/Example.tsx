import { useState } from 'react';
import { Slider } from '@arcanearts/react';

export type Settings = { mode: 'editable' | 'locked' };
export default function Example({ mode }: Settings) {
  const [opacity, setOpacity] = useState(75);
  return <div className="proof-specimen">
    <img className="proof-plate" src="./tome-registration.svg" alt="Registration proof" style={{ opacity: opacity / 100 }} />
    <Slider label="Ink opacity" value={opacity} onChange={setOpacity} step={5} disabled={mode === 'locked'} formatValue={v => v + '%'} />
  </div>;
}
