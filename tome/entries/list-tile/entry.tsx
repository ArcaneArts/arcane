import { ParameterField } from '@arcanearts/react';
import { Rows3 } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, positions, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'List Tile', section: 'components', category: 'Display', icon: Rows3,
  description: 'Show a flat row, action, switch, or tri-state checkbox.', Example, defaults: { mode: 'checkbox', glass: false, controlPosition: 'trailing' },
  fields: (settings, change) => <>
    <Choice label="Mode" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <Choice label="Control position" value={settings.controlPosition} choices={positions} onChange={controlPosition => change({ controlPosition })} />
    <ParameterField kind="toggle" label="Glass" value={settings.glass} onChange={glass => change({ glass })} />
  </>,
});
