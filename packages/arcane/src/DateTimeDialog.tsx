import { useRef, useState, type FormEvent } from 'react';
import { ActionButton } from './ActionButton';
import { AdaptiveDialog, type AdaptiveDialogProps } from './AdaptiveDialog';

type DateRange = { start: string; end: string };
type Base = Pick<AdaptiveDialogProps, 'open' | 'onOpenChange' | 'title' | 'description' | 'placement' | 'trigger'> & {
  confirmLabel?: string;
  cancelLabel?: string;
};
type Bounds = { min?: string; max?: string };
type Selection =
  | ({ kind: 'date'; initialValue?: string; onConfirm: (date: string) => void } & Bounds)
  | ({ kind: 'time'; initialValue?: string; seconds?: boolean; onConfirm: (time: string) => void } & Bounds)
  | ({ kind: 'multiple'; initialValue?: readonly string[]; onConfirm: (dates: string[]) => void } & Bounds)
  | ({ kind: 'range'; initialValue?: DateRange; onConfirm: (range: DateRange) => void } & Bounds);

export type DateTimeDialogProps = Base & Selection;

export function DateTimeDialog(props: DateTimeDialogProps) {
  const { open, onOpenChange, title, description, placement, trigger } = props;
  return <AdaptiveDialog {...{ open, onOpenChange, title, description, placement, trigger }} dismissal="explicit">
    <PickerForm key={props.kind} props={props} />
  </AdaptiveDialog>;
}

function PickerForm({ props }: { props: DateTimeDialogProps }) {
  const { kind, min, max, confirmLabel = 'Apply', cancelLabel = 'Cancel' } = props;
  const [dates, setDates] = useState(() => props.kind === 'multiple' ? [...new Set(props.initialValue)].sort() : []);
  const [start, setStart] = useState(() => props.kind === 'range' ? props.initialValue?.start ?? '' : '');
  const candidate = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState('');

  function addDate() {
    const input = candidate.current;
    if (!input?.value || !input.reportValidity()) return;
    const date = input.value;
    if (dates.includes(date)) { setNotice(`${date} is already selected.`); return; }
    setDates(current => [...current, date].sort());
    setNotice(`Added ${date}.`);
    input.value = '';
    input.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (props.kind === 'multiple') {
      if (!dates.length) { setNotice('Add at least one date.'); candidate.current?.focus(); return; }
      props.onConfirm(dates);
    } else if (props.kind === 'range') {
      const from = data.get('start');
      const end = data.get('end');
      if (typeof from !== 'string' || !from || typeof end !== 'string' || !end || end < from) return;
      props.onConfirm({ start: from, end });
    } else {
      const value = data.get('value');
      if (typeof value !== 'string' || !value) return;
      props.onConfirm(value);
    }
    props.onOpenChange(false);
  }

  return <form onSubmit={submit}>
    {kind === 'multiple' ? <>
      <label className="arc-dialog-field">Add a date
        <input ref={candidate} className="arc-control" type="date" min={min} max={max}
          onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); addDate(); } }} />
      </label>
      <ActionButton label="Add date" variant="outline" onClick={addDate} />
      <p className="arc-picker-notice" role="status">{notice}</p>
      {dates.length > 0 && <ul className="arc-picker-dates" aria-label="Selected dates">{dates.map(date => <li key={date}>
        <time dateTime={date}>{date}</time><ActionButton label={`Remove ${date}`} onClick={() => {
          setDates(current => current.filter(item => item !== date)); setNotice(`Removed ${date}.`); candidate.current?.focus();
        }} />
      </li>)}</ul>}
    </> : kind === 'range' ? <>
      <label className="arc-dialog-field">Start date<input className="arc-control" type="date" name="start" required value={start}
        min={min} max={max} onChange={event => setStart(event.target.value)} /></label>
      <label className="arc-dialog-field">End date<input className="arc-control" type="date" name="end" required min={start || min} max={max}
        defaultValue={props.initialValue?.end} /></label>
    </> : <label className="arc-dialog-field">{kind === 'time' ? 'Time' : 'Date'}
      <input className="arc-control" type={kind} name="value" required min={min} max={max} defaultValue={props.initialValue}
        step={kind === 'time' && props.seconds ? 1 : undefined} />
    </label>}
    <div className="arc-dialog-actions"><ActionButton label={cancelLabel} onClick={() => props.onOpenChange(false)} />
      <ActionButton label={confirmLabel} type="submit" variant="solid" /></div>
  </form>;
}
