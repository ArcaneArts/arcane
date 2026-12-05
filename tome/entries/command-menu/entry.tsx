import { ParameterField } from '@arcanearts/react';
import { Command } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Command Menu', section: 'components', category: 'Overlays', icon: Command,
  description: 'Find commands by name or keyword, then run one from the keyboard.', Example,
  defaults: { initialQuery: '', canPublish: false },
  thumbnail: () => <div className="specimen-stack specimen-paper"><small>Find a command…</small><strong>Open proof</strong><span>Export edition</span></div>,
  fields: (settings, change) => <>
    <ParameterField kind="text" label="Initial query" value={settings.initialQuery} onChange={initialQuery => change({ initialQuery })} />
    <ParameterField kind="toggle" label="Allow publishing" value={settings.canPublish} onChange={canPublish => change({ canPublish })} />
  </>,
});
