import { useState } from 'react';
import { CycleButton, Expander, FancyProgress } from '@arcanearts/react';
import { ArrowRight, BookOpen, Bookmark, Type } from 'lucide-react';

const sizes = ['Small', 'Medium', 'Large'] as const;
const chapters = [
  ['Lists and grids', 'Use a list when people recognize an item by name. Use a grid when they recognize it by its artwork.'],
  ['Focus and selection', 'Focus shows where the next key press will go. Selection shows which item is open. Keep both visible.'],
  ['Motion', 'Animate the group once when it appears. Keep its controls available before the animation finishes.'],
] as const;
export type Settings = { book: string; notes: boolean };

export default function Example({ book, notes }: Settings) {
  const [index, setIndex] = useState(0);
  const [size, setSize] = useState<typeof sizes[number]>('Medium');
  const chapter = chapters[index] ?? chapters[0];
  return <article className="screen-sheet reader" data-size={size}>
    <header><span className="micro"><BookOpen size={13} />{book || 'Interface notes'}</span>
      <CycleButton label="Reading size" values={sizes} value={size} onValueChange={setSize} renderValue={value => <><Type size={14} />{value}</>} /></header>
    <small className="micro">Chapter {index + 1} of {chapters.length}</small><h3>{chapter[0]}</h3><p>{chapter[1]}</p>
    {notes && <Expander title="Reading note" leading={<Bookmark size={14} />}>Try changing the text size. Your place stays the same.</Expander>}
    <FancyProgress label="Reading progress" value={(index + 1) / chapters.length} />
    <button className="screen-action" onClick={() => setIndex((index + 1) % chapters.length)}>{index === chapters.length - 1 ? 'Read again' : 'Next chapter'}<ArrowRight size={14} /></button>
  </article>;
}
