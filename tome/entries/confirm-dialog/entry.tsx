import { ParameterField, Button } from '@arcanearts/react';
import { ShieldAlert } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Confirm Dialog', section: 'components', category: 'Overlays', icon: ShieldAlert,
  description: 'Confirm or cancel an action, with optional typed verification.', Example,
  defaults: { verify: false, destructive: true, ignoreCase: false },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Delete proof?</strong><div className="specimen-actions"><Button label="Cancel" /><Button label="Delete" variant="solid" /></div></div>,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Require verification text" value={settings.verify} onChange={verify => change({ verify })} />
    <ParameterField kind="toggle" label="Destructive action" value={settings.destructive} onChange={destructive => change({ destructive })} />
    {settings.verify && <ParameterField kind="toggle" label="Ignore case" value={settings.ignoreCase} onChange={ignoreCase => change({ ignoreCase })} />}
  </>,
});
