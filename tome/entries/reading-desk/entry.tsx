import { BookOpen } from 'lucide-react';
import { ParameterField } from '@arcanearts/react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Reading Desk', section: 'screens', category: 'Reader', icon: BookOpen,
  description: 'Turn a page, change text size, and open a reading note.', Example, defaults: { book: 'Interface notes', notes: true },
  fields: (settings, change) => <>
    <ParameterField kind="text" label="Book title" value={settings.book} onChange={book => change({ book })} />
    <ParameterField kind="toggle" label="Show reading note" value={settings.notes} onChange={notes => change({ notes })} />
  </> });
