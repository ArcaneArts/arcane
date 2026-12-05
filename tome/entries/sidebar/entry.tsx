import { ParameterField } from '@arcanearts/react';
import { PanelLeft } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Sidebar', section: 'components', category: 'Navigation', icon: PanelLeft,
  description: 'Switch sections from a vertical list or icon rail on wide screens.', Example, defaults: { rail: false, badges: true },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Icon rail" value={settings.rail} onChange={rail => change({ rail })} />
    <ParameterField kind="toggle" label="Unread counts" value={settings.badges} onChange={badges => change({ badges })} />
  </>,
});
