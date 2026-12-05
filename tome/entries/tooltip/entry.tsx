import { MessageSquare } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Tooltip', section: 'components', category: 'Overlays', icon: MessageSquare,
  description: 'Name an icon command on hover or focus.', Example, defaults: { side: 'top' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><small>↶</small><strong>Undo last edit</strong></div>,
  fields: (settings, change) => <Choice label="Side" value={settings.side}
    choices={['top', 'right', 'bottom'] as const} onChange={side => change({ side })} />,
});
