import { ParameterField } from '@arcanearts/react';
import { Library } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Field Library', section: 'screens', category: 'Navigation', icon: Library,
  description: 'Browse field editions, save a book and revisit recent reads.', Example, defaults: { authors: true },
  thumbnail: () => <div className="navigation-thumbnail"><span className="field-cover" /><div><strong>Tidal marks</strong><small>Mara Lin</small></div></div>,
  fields: (s, change) => <ParameterField kind="toggle" label="Show authors" value={s.authors} onChange={authors => change({ authors })} />,
});
