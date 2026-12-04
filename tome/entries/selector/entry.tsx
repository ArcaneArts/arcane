import { ParameterField } from '@arcanearts/react';
import { ListChecks } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Selector', section: 'components', category: 'Inputs', icon: ListChecks,
  description: 'Choose one value from a select box or radio cards.', Example, defaults: { mode: 'cards', disabled: false },
  fields: (settings, change) => <>
    <Choice label="Presentation" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </>,
});
