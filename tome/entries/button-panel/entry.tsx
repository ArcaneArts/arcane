import { ParameterField } from '@arcanearts/react';
import { PanelBottom } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Button Panel', section: 'components', category: 'Layout', icon: PanelBottom,
  description: 'Group related labeled actions in source order.', Example, defaults: { compact: false, allowExport: true },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Compact" value={settings.compact} onChange={compact => change({ compact })} />
    <ParameterField kind="toggle" label="Allow export" value={settings.allowExport} onChange={allowExport => change({ allowExport })} />
  </>,
});
