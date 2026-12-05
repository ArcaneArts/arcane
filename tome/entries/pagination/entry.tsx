import { BookOpen } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Pagination', section: 'components', category: 'Collections', icon: BookOpen,
  description: 'Page through a sorted proof register and retain selected rows.', Example, defaults: { density: 'regular' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Field atlas · Cover</strong><small>1–5 of 24　 ‹　›</small></div>,
  fields: (settings, change) => <Choice label="Density" value={settings.density}
    choices={['regular', 'compact'] as const} onChange={density => change({ density })} />,
});
