import { useState } from 'react';
import { CycleButton, Expander, FancyProgress } from '@arcanearts/react';
import { ArrowRight, BookOpen, Bookmark, Type } from 'lucide-react';

const sizes = ['Small', 'Medium', 'Large'] as const;
const chapters = [
  ['The binding', 'The first sheet folds against the grain. The next lies flat. A book begins in the space between those two gestures.'],
  ['The signature', 'Eight leaves rest inside one another. Hold them to the light and the faint lines in the paper run from edge to edge.'],
  ['The colophon', 'At the end, the printer leaves a small record: the place, the paper, and the hands that made the edition.'],
] as const;
export type Settings = { book: string; notes: boolean };

export default function Example({ book, notes }: Settings) {
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState<typeof sizes[number]>('Medium');
  const chapter = chapters[index] ?? chapters[0];
  return <article className="screen-sheet reader" data-size={size}>
    <header><span className="micro"><BookOpen size={13} />{book || 'Book of forms'}</span>
      <CycleButton label="Reading size" values={sizes} value={size} onValueChange={setSize} renderValue={value => <><Type size={14} />{value}</>} /></header>
    <small className="micro">Chapter {index + 1} of {chapters.length}</small><h3>{chapter[0]}</h3><p>{chapter[1]}</p>
    {notes && <Expander title="Marginalia" leading={<Bookmark size={14} />}>Read the last sentence aloud before turning the page.</Expander>}
    <FancyProgress label="Reading progress" value={(index + 1) / chapters.length} />
    <button className="screen-action" onClick={() => setIndex((index + 1) % chapters.length)}>{index === chapters.length - 1 ? 'Read again' : 'Next chapter'}<ArrowRight size={14} /></button>
  </article>;
}
