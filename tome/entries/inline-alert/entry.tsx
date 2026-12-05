import { CircleAlert } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Inline Alert', section: 'components', category: 'Feedback', icon: CircleAlert,
  description: 'Explain a failure beside the control and offer a recovery action.', Example, defaults: { announcement: 'polite' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Preview unavailable</strong><small>Retry preview</small></div>,
  fields: (settings, change) => <Choice label="Announcement" value={settings.announcement}
    choices={['polite', 'assertive'] as const} onChange={announcement => change({ announcement })} />,
});
