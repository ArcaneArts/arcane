import { ParameterField } from '@arcanearts/react';
import { MousePointer2 } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Menu Target', section: 'components', category: 'Overlays', icon: MousePointer2,
  description: 'Give rows right-click and touch-and-hold actions that match their More button.', Example,
  defaults: { descriptions: true, deletable: true },
  thumbnail: () => <div className="specimen-stack specimen-paper"><small>Thursday proofs</small><strong>Archive message</strong><span>Mark unread</span></div>,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Descriptions" value={settings.descriptions} onChange={descriptions => change({ descriptions })} />
    <ParameterField kind="toggle" label="Include Delete" value={settings.deletable} onChange={deletable => change({ deletable })} />
  </>,
});
