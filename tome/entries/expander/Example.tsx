import { Expander } from '@arcanearts/react';
import { BookOpenText } from 'lucide-react';

export type Settings = { title: string; icon: boolean; disabled: boolean };

export default function Example({ title, icon, disabled }: Settings) {
  return <div className="note-example"><Expander title={title || 'Notes'} leading={icon && <BookOpenText size={17} />} disabled={disabled}>
    The preview stays beside the list on wide screens. On a phone, each item opens its own page.
  </Expander></div>;
}
