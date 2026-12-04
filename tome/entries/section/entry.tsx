import { ParameterField } from '@arcanearts/react';
import { PanelTop } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Section', section: 'components', category: 'Layout', icon: PanelTop,
  description: 'Pin a section heading or let readers collapse its contents.', Example,
  defaults: { sticky: true, glass: true, expandable: true },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Sticky heading" value={settings.sticky} onChange={sticky => change({ sticky })} />
    <ParameterField kind="toggle" label="Blur behind heading" value={settings.glass} onChange={glass => change({ glass })} />
    <ParameterField kind="toggle" label="Expandable" value={settings.expandable} onChange={expandable => change({ expandable })} />
  </>,
});
