import { ParameterField } from '@arcanearts/react';
import { MessagesSquare } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Studio Chat', section: 'screens', category: 'Communication', icon: MessagesSquare,
  description: 'Switch between two studio channels and keep each conversation intact.', Example,
  defaults: { readOnly: false, tiles: false },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Read-only" value={settings.readOnly} onChange={readOnly => change({ readOnly })} />
    <ParameterField kind="toggle" label="Flat message tiles" value={settings.tiles} onChange={tiles => change({ tiles })} />
  </>,
  thumbnail: () => <div className="screen-art thread-art"><strong>Studio channels</strong><span>Cover proof</span><span>Press room</span></div>,
});
