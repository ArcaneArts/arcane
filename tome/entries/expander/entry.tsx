import { ChevronsUpDown } from 'lucide-react';
import { ParameterField } from '@arcanearts/react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Expander', section: 'components', category: 'Disclosure', icon: ChevronsUpDown,
  description: 'Reveal supporting detail beneath a heading.', Example, defaults: { title: 'Layout details', icon: true, disabled: false },
  fields: (settings, change) => <>
    <ParameterField kind="text" label="Heading" value={settings.title} onChange={title => change({ title })} />
    <ParameterField kind="toggle" label="Leading icon" value={settings.icon} onChange={icon => change({ icon })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </> });
