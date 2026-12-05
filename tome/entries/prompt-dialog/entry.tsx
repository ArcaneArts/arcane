import { ParameterField } from '@arcanearts/react';
import { TextCursorInput } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { kinds, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Prompt Dialog', section: 'components', category: 'Overlays', icon: TextCursorInput,
  description: 'Collect a title, note, email, or masked value in a dialog.', Example,
  defaults: { kind: 'text', prefill: false },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Rename proof</strong><input className="arc-control" value="Cover proof" readOnly /></div>,
  fields: (settings, change) => <>
    <Choice label="Field type" value={settings.kind} choices={kinds} onChange={kind => change({ kind })} />
    <ParameterField kind="toggle" label="Prefill" value={settings.prefill} onChange={prefill => change({ prefill })} />
  </>,
});
