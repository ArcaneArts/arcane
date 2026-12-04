import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { narrowModes, sides, wideModes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Adaptive Navigation', section: 'components', category: 'Layout', icon: PanelsTopLeft,
  description: 'Switch sections from a sidebar, icon rail, drawer, or bottom tabs.', Example,
  defaults: { wide: 'sidebar', narrow: 'tabs', side: 'start', actions: true },
  fields: (settings, change) => <>
    <Choice label="Wide navigation" value={settings.wide} choices={wideModes} onChange={wide => change({ wide })} />
    <Choice label="Narrow navigation" value={settings.narrow} choices={narrowModes} onChange={narrow => change({ narrow })} />
    <Choice label="Sidebar side" value={settings.side} choices={sides} onChange={side => change({ side })} />
    <ParameterField kind="toggle" label="Show top action" value={settings.actions} onChange={actions => change({ actions })} />
  </>,
  thumbnail: () => <div className="screen-art navigation-art"><strong>Desk</strong><span>Press</span><span>Archive</span></div>,
});
