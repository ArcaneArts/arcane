import { useState } from 'react';
import { Expander, FancyProgress } from '@arcanearts/react';
import { Check, Layers, Printer } from 'lucide-react';

export type Settings = { copies: number; spark: boolean };

export default function Example({ copies, spark }: Settings) {
  const [printed, setPrinted] = useState(0);
  const count = Math.min(printed, copies);
  const done = count === copies;
  return <article className="screen-sheet press">
    <header><span className="micro"><Printer size={13} />Print queue</span><span className="screen-count">{count} / {copies}</span></header>
    <h3>Interface proofs.pdf</h3>
    <p aria-live="polite">{done ? 'Print job complete.' : `${copies - count} ${(copies - count) === 1 ? 'sheet' : 'sheets'} left to print.`}</p>
    <FancyProgress label="Sheets printed" value={count / copies} spark={spark} />
    <Expander title="Job details" leading={<Layers size={14} />}>Uncoated ivory stock · Single ink · A5</Expander>
    <button className="screen-action" onClick={() => setPrinted(done ? 0 : count + 1)}><Check size={14} />{done ? 'Start new run' : 'Print one sheet'}</button>
  </article>;
}
