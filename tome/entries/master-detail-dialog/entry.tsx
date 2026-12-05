import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Master Detail Dialog', section: 'components', category: 'Overlays', icon: PanelsTopLeft,
  description: 'Open details alongside a list on desktop, or in place on a phone.', Example,
  defaults: { oneItem: false, hideSingle: true },
  thumbnail: () => <div className="specimen-stack specimen-paper"><small>Production / Edition 02</small><strong>Cover registration</strong><span>Approved for print</span></div>,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Only one item" value={settings.oneItem} onChange={oneItem => change({ oneItem })} />
    <ParameterField kind="toggle" label="Skip list for single item" value={settings.hideSingle} onChange={hideSingle => change({ hideSingle })} />
  </>,
});
