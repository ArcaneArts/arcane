import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Card', section: 'components', category: 'Display', icon: PanelsTopLeft,
  description: 'Group a titled item, optional details, and an action.', Example, defaults: { variant: 'soft', showBody: true },
  fields: (settings, change) => <>
    <Choice label="Variant" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <ParameterField kind="toggle" label="Show body" value={settings.showBody} onChange={showBody => change({ showBody })} />
  </>,
});
