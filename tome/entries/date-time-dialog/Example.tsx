import { useState } from 'react';
import { ActionButton, DateTimeDialog } from '@arcanearts/react';

export const kinds = ['date', 'multiple', 'range', 'time'] as const;
export type Settings = { kind: typeof kinds[number]; prefill: boolean; seconds: boolean };

export default function Example({ kind, prefill, seconds }: Settings) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('No schedule selected');
  const date = '2027-01-14';
  const end = '2027-01-16';
  const base = { open, onOpenChange: setOpen, title: 'Schedule proofing', description: 'Choose when to review the next proof.',
    trigger: <ActionButton label="Set proof schedule" variant="outline" /> };
  return <div className="control-example">
    {kind === 'range' ? <DateTimeDialog {...base} kind="range" initialValue={prefill ? { start: date, end } : undefined}
      onConfirm={range => setResult(`${range.start} to ${range.end}`)} />
      : kind === 'multiple' ? <DateTimeDialog {...base} kind="multiple" initialValue={prefill ? [date, end] : undefined}
        onConfirm={dates => setResult(dates.join(', '))} />
      : kind === 'time' ? <DateTimeDialog {...base} kind="time" seconds={seconds} initialValue={prefill ? '09:30' : undefined} onConfirm={setResult} />
      : <DateTimeDialog {...base} kind="date" initialValue={prefill ? date : undefined} onConfirm={setResult} />}
    <output>{result}</output>
  </div>;
}
