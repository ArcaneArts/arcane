import { Badge } from '@arcanearts/react';
import { Tag } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Badge', section: 'components', category: 'Feedback', icon: Tag,
  description: 'Show the current review status alongside a proof.', Example, defaults: { status: 'awaiting' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><Badge tone="accent">Approved for press</Badge></div>,
  fields: (settings, change) => <Choice label="Status" value={settings.status}
    choices={['awaiting', 'approved'] as const} onChange={status => change({ status })} />,
});
