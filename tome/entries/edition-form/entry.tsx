import { ParameterField } from '@arcanearts/react';
import { ClipboardPen } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Edition Form', section: 'screens', category: 'Workflow', icon: ClipboardPen,
  description: 'Edit, validate, and review an edition before saving it.', Example,
  defaults: { review: true, requireNotes: false },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Review before saving" value={settings.review} onChange={review => change({ review })} />
    <ParameterField kind="toggle" label="Require a proof note" value={settings.requireNotes} onChange={requireNotes => change({ requireNotes })} />
  </>,
});
