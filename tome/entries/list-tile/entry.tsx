import { ParameterField, ListTile } from '@arcanearts/react';
import { Rows3 } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, positions, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'List Tile', section: 'components', category: 'Display', icon: Rows3,
  description: 'Show text-first rows that open, toggle, select, or carry their own controls.', Example,
  defaults: { mode: 'action', descriptions: true, actions: true, controlPosition: 'trailing' },
  thumbnail: () => <div className="specimen-stack"><ListTile title="Mara Lin" description="Thursday proofs" emphasized /><ListTile title="Theo Park" description="Studio booking" /></div>,
  fields: (settings, change) => <>
    <Choice label="Mode" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="toggle" label="Descriptions" value={settings.descriptions} onChange={descriptions => change({ descriptions })} />
    {(settings.mode === 'action' || settings.mode === 'plain') &&
      <ParameterField kind="toggle" label="Trailing controls" value={settings.actions} onChange={actions => change({ actions })} />}
    {(settings.mode === 'switch' || settings.mode === 'checkbox') &&
      <Choice label="Control position" value={settings.controlPosition} choices={positions} onChange={controlPosition => change({ controlPosition })} />}
  </>,
});
