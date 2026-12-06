import { ParameterField } from '@arcanearts/react';
import { BookOpen } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Edition House', section: 'screens', category: 'Navigation', icon: BookOpen,
  description: 'Open an edition, browse its plates, and move between contributors and the cover.', Example,
  defaults: { rail: false },
  thumbnail: () => <div className="edition-artwork" data-cover="atlas"><strong>Tidal atlas</strong></div>,
  fields: (s, change) => <ParameterField kind="toggle" label="Icon rail" value={s.rail} onChange={rail => change({ rail })} />,
});
