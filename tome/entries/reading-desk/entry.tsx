import { ParameterField } from '@arcanearts/react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Reading Desk', section: 'screens', category: 'Reader', number: 6, paper: 'vellum',
  description: 'Turn a page, change type size, and unfold the marginalia.', Example, defaults: { book: 'Book of forms', notes: true },
  fields: (settings, change) => <>
    <ParameterField kind="text" label="Book title" value={settings.book} onChange={book => change({ book })} />
    <ParameterField kind="toggle" label="Marginalia" value={settings.notes} onChange={notes => change({ notes })} />
  </> });
