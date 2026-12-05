import { ParameterField } from '@arcanearts/react';
import { TextCursorInput } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { kinds, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Form Field', section: 'components', category: 'Inputs', icon: TextCursorInput,
  description: 'Connect a label, helper text, and validation to a native input.', Example, defaults: { kind: 'text', disabled: false, showError: false },
  thumbnail: () => <div className="specimen-stack"><strong>Edition title</strong><input className="arc-control" value="Field notes" readOnly /></div>,
  fields: (settings, change) => <>
    <Choice label="Field type" value={settings.kind} choices={kinds} onChange={kind => change({ kind })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
    <ParameterField kind="toggle" label="Show error" value={settings.showError} onChange={showError => change({ showError })} />
  </>,
});
