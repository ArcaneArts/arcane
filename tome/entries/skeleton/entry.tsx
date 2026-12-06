import { Skeleton } from '@arcanearts/react';
import { Loader } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Skeleton', section: 'components', category: 'Feedback', icon: Loader,
  description: 'Reserve space for a proof while its preview loads.', Example, defaults: { delay: 'short' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><Skeleton width="9rem" height="2.5rem" /><Skeleton width="6rem" /></div>,
  fields: (settings, change) => <Choice label="Delay" value={settings.delay}
    choices={['short', 'long'] as const} onChange={delay => change({ delay })} />,
});
