import { ParameterField, BottomTabBar } from '@arcanearts/react';
import { PanelBottom, Inbox, Star, Archive } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Bottom Tab Bar', section: 'components', category: 'Navigation', icon: PanelBottom,
  description: 'Switch sections with icon-over-label tabs at phone width.', Example, defaults: { disabledArchive: false, badges: true },
  thumbnail: () => <BottomTabBar label="Mail" activeId="inbox" onNavigate={() => {}} items={[{ id: 'inbox', label: 'Inbox', icon: <Inbox size={20} /> }, { id: 'star', label: 'Starred', icon: <Star size={20} /> }, { id: 'archive', label: 'Archive', icon: <Archive size={20} /> }]} />,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Disable archive" value={settings.disabledArchive} onChange={disabledArchive => change({ disabledArchive })} />
    <ParameterField kind="toggle" label="Unread counts" value={settings.badges} onChange={badges => change({ badges })} />
  </>,
});
