import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { placements, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Tabbed', section: 'components', category: 'Layout', icon: PanelsTopLeft,
  description: 'Switch content panels without navigating away.', Example, defaults: { placement: 'top', keepMounted: true },
  fields: (settings, change) => <>
    <Choice label="Placement" value={settings.placement} choices={placements} onChange={placement => change({ placement })} />
    <ParameterField kind="toggle" label="Keep mounted" value={settings.keepMounted} onChange={keepMounted => change({ keepMounted })} />
  </>,
});
