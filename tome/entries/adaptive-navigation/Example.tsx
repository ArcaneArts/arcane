import { useState } from 'react';
import { ActionButton, AdaptiveNavigation, type NavigationItem } from '@arcanearts/react';
import { BookOpen, Boxes, Printer, Star } from 'lucide-react';

export const wideModes = ['sidebar', 'rail', 'drawer'] as const;
export const narrowModes = ['tabs', 'drawer'] as const;
export const sides = ['start', 'end'] as const;
export type Settings = { wide: typeof wideModes[number]; narrow: typeof narrowModes[number]; side: typeof sides[number]; actions: boolean };
const rooms = [
  { id: 'desk', label: 'Desk', icon: <BookOpen size={18} />, records: ['Cover proof', 'First signature', 'Endpapers', 'Colophon'] },
  { id: 'press', label: 'Press', icon: <Printer size={18} />, records: ['Registration', 'Black plate', 'Spot color', 'Drying rack'] },
  { id: 'archive', label: 'Archive', icon: <Boxes size={18} />, records: ['Winter edition', 'Field notes', 'Type specimens', 'Back issues'] },
] as const satisfies readonly (NavigationItem & { records: readonly string[] })[];

export default function Example({ wide, narrow, side, actions }: Settings) {
  const [activeId, setActiveId] = useState('desk');
  const [starred, setStarred] = useState<string[]>([]);
  const room = rooms.find(item => item.id === activeId) ?? rooms[0];
  return <div className="screen-specimen">
    <AdaptiveNavigation title={room.label} label="Print studio" items={rooms} activeId={activeId} onNavigate={setActiveId}
      wide={wide} narrow={narrow} side={side} sidebarHeader={<strong>Print studio</strong>}
      actions={actions ? <ActionButton label={`Star ${room.label}`} aria-pressed={starred.includes(room.id)}
        icon={<Star size={17} fill={starred.includes(room.id) ? 'currentColor' : 'none'} />} iconOnly
        onClick={() => setStarred(previous => previous.includes(room.id) ? previous.filter(id => id !== room.id) : [...previous, room.id])} /> : undefined}>
      <ol className="screen-specimen-rows">{Array.from({ length: 12 }, (_, index) =>
        <li key={index}>{String(index + 1).padStart(2, '0')} · {room.records[index % room.records.length]}</li>)}</ol>
    </AdaptiveNavigation>
  </div>;
}
