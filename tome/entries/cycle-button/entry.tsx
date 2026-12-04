import { ParameterField } from '@arcanearts/react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Cycle Button', section: 'components', category: 'Input', number: 1, paper: 'clay',
  description: 'Step through an ordered set of choices.', Example, defaults: { variant: 'solid', disabled: false },
  fields: (settings, change) => <>
    <Choice label="Variant" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </> });
