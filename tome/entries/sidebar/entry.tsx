import { ParameterField, Sidebar } from '@arcanearts/react';
import { PanelLeft, Inbox, Star } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Sidebar', section: 'components', category: 'Navigation', icon: PanelLeft,
  description: 'Switch sections from a vertical list or icon rail on wide screens.', Example, defaults: { rail: false, badges: true },
  thumbnail: () => <Sidebar label="Mail" activeId="inbox" onNavigate={() => {}} items={[{ id: 'inbox', label: 'Inbox', icon: <Inbox size={16} /> }, { id: 'star', label: 'Starred', icon: <Star size={16} /> }]} />,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Icon rail" value={settings.rail} onChange={rail => change({ rail })} />
    <ParameterField kind="toggle" label="Unread counts" value={settings.badges} onChange={badges => change({ badges })} />
  </>,
});
