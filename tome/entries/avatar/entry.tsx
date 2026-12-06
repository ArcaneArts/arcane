import { Avatar } from '@arcanearts/react';
import { CircleUser } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Avatar', section: 'components', category: 'Content', icon: CircleUser,
  description: 'Identify a reviewer or studio with an image or initials.', Example, defaults: { image: 'loaded' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><Avatar name="Press Studio" src="./tome-registration.svg" /><span>Press Studio</span></div>,
  fields: (settings, change) => <Choice label="Image" value={settings.image}
    choices={['loaded', 'absent', 'failed'] as const} onChange={image => change({ image })} />,
});
