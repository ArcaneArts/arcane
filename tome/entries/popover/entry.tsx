import { PanelTop } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Popover', section: 'components', category: 'Overlays', icon: PanelTop,
  description: 'Adjust a setting beside its trigger or in a phone sheet.', Example, defaults: { alignment: 'end' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Proof settings</strong><span>☑ Show annotations</span></div>,
  fields: (settings, change) => <Choice label="Alignment" value={settings.alignment}
    choices={['end', 'start', 'center'] as const} onChange={alignment => change({ alignment })} />,
});
