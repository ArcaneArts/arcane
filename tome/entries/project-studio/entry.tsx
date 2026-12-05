import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft, Layers3 } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Project Studio', section: 'screens', category: 'Navigation', icon: PanelsTopLeft,
  description: 'Switch projects, find a proof and approve it for press.', Example, defaults: { groups: true },
  thumbnail: () => <div className="navigation-thumbnail"><Layers3 size={28} /><div><strong>Field atlas</strong><small>Estuary foldout</small></div></div>,
  fields: (s, change) => <ParameterField kind="toggle" label="Group projects" value={s.groups} onChange={groups => change({ groups })} />,
});
