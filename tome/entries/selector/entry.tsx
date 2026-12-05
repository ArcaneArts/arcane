import { ParameterField, Button } from '@arcanearts/react';
import { ListChecks } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Selector', section: 'components', category: 'Inputs', icon: ListChecks,
  description: 'Choose one value from a segmented control, radio cards, or a select box.', Example,
  defaults: { mode: 'segmented', disabled: false, allowNone: false },
  thumbnail: () => <div className="specimen-actions specimen-paper"><Button label="All" variant="solid" /><Button label="Unread" /></div>,
  fields: (settings, change) => <>
    <Choice label="Presentation" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="toggle" label="Allow no choice" value={settings.allowNone} onChange={allowNone => change({ allowNone })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </>,
});
