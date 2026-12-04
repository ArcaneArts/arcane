import { ParameterField } from '@arcanearts/react';
import { PencilLine } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Editable Text', section: 'components', category: 'Inputs', icon: PencilLine,
  description: 'Edit a label in place with separate save and cancel actions.', Example, defaults: { multiline: false, readOnly: false },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Multiline" value={settings.multiline} onChange={multiline => change({ multiline })} />
    <ParameterField kind="toggle" label="Read only" value={settings.readOnly} onChange={readOnly => change({ readOnly })} />
  </>,
});
