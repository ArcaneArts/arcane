import { SpecimenFrame, type Paper } from '@arcanearts/react';
import { Asterisk } from 'lucide-react';

export const papers = ['vellum', 'sage', 'clay', 'slate'] as const;
export type Settings = { paper: Paper; grid: boolean };

export default function Example({ paper, grid }: Settings) {
  return <div className="frame-example"><SpecimenFrame label="Paper sample" paper={paper} grid={grid}>
    <Asterisk size={38} strokeWidth={1} aria-hidden="true" />
  </SpecimenFrame></div>;
}
