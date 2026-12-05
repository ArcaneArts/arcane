import { ParameterField } from '@arcanearts/react';
import { PanelLeft } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Sidebar', section: 'components', category: 'Navigation', icon: PanelLeft,
  description: 'Move between sections using a vertical list or compact icon rail.', Example, defaults: { rail: false },
  fields: (settings, change) => <ParameterField kind="toggle" label="Icon rail" value={settings.rail} onChange={rail => change({ rail })} />,
});
