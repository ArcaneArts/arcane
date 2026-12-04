import { useRef, useState, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';

export type ReorderableItem = { id: string; label: string; content?: ReactNode; fixed?: boolean; locked?: boolean };
export type ReorderableListProps = {
  label: string;
  items: readonly ReorderableItem[];
  onReorder: (items: ReorderableItem[]) => void;
  mode?: 'move' | 'swap';
  drag?: boolean;
};

export function ReorderableList({ label, items, onReorder, mode = 'move', drag = true }: ReorderableListProps) {
  const source = useRef<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  function getMove(from: number, to: number) {
    const item = items[from];
    const destination = items[to];
    if (!item || !destination || from === to || item.fixed ||
      items.slice(Math.min(from, to), Math.max(from, to) + 1).some(row => row.locked)) return null;
    return { item, destination };
  }

  function move(from: number, to: number) {
    const change = getMove(from, to);
    if (!change) return;
    const next = [...items];
    const { item, destination } = change;
    if (mode === 'swap') [next[from], next[to]] = [destination, item];
    else { next.splice(from, 1); next.splice(to, 0, item); }
    onReorder(next);
    setStatus(`${item.label} moved to position ${to + 1} of ${next.length}.`);
  }

  function finishDrag() { source.current = null; setOver(null); }

  return <div className="arc-reorder">
    <ol aria-label={label}>
      {items.map((item, index) => <li key={item.id} className="arc-reorder-item" data-over={over === item.id || undefined}
        onDragOver={event => {
          if (!drag || !getMove(items.findIndex(row => row.id === source.current), index)) return;
          event.preventDefault(); event.dataTransfer.dropEffect = 'move'; setOver(item.id);
        }} onDragLeave={event => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setOver(null);
        }} onDrop={event => {
          if (!drag || !source.current) return;
          event.preventDefault(); move(items.findIndex(row => row.id === source.current), index); finishDrag();
        }}>
        {drag && !item.fixed && !item.locked && <span className="arc-reorder-handle" draggable aria-hidden="true"
          onDragStart={event => {
            source.current = item.id; event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', item.label);
          }} onDragEnd={finishDrag}>⠿</span>}
        <div className="arc-reorder-content">{item.content ?? item.label}
          {item.locked && <small>Locked</small>}{item.fixed && !item.locked && <small>Not draggable</small>}
        </div>
        <div className="arc-reorder-actions">
          <ActionButton label={`Move ${item.label} up`} icon="↑" iconOnly aria-disabled={!getMove(index, index - 1)} onClick={() => move(index, index - 1)} />
          <ActionButton label={`Move ${item.label} down`} icon="↓" iconOnly aria-disabled={!getMove(index, index + 1)} onClick={() => move(index, index + 1)} />
        </div>
      </li>)}
    </ol>
    <p className="arc-reorder-status" role="status">{status}</p>
  </div>;
}
