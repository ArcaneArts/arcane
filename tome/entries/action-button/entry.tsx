import { ParameterField } from '@arcanearts/react';
import { Pin } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Action Button', section: 'components', category: 'Inputs', icon: Pin,
  description: 'Name an icon-only, inline, or labeled action.', Example, defaults: { variant: 'quiet', iconOnly: false, disabled: false },
  fields: (settings, change) => <>
    <Choice label="Variant" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <ParameterField kind="toggle" label="Icon only" value={settings.iconOnly} onChange={iconOnly => change({ iconOnly })} />
    <ParameterField kind="toggle" label="Disabled" value={settings.disabled} onChange={disabled => change({ disabled })} />
  </>,
});
