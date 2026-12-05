import { ParameterField, Button } from '@arcanearts/react';
import { PanelBottom } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { placements, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Adaptive Dialog', section: 'components', category: 'Overlays', icon: PanelBottom,
  description: 'Open a desktop dialog or a bottom sheet with sticky controls.', Example,
  defaults: { placement: 'adaptive', explicit: false, long: true },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Edition settings</strong><small>Choose the paper for this run.</small><Button label="Done" variant="solid" /></div>,
  fields: (settings, change) => <>
    <Choice label="Placement" value={settings.placement} choices={placements} onChange={placement => change({ placement })} />
    <ParameterField kind="toggle" label="Explicit dismissal" value={settings.explicit} onChange={explicit => change({ explicit })} />
    <ParameterField kind="toggle" label="Scrollable content" value={settings.long} onChange={long => change({ long })} />
  </>,
});
