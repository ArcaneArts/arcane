import { ParameterField } from '@arcanearts/react';
import { LayoutGrid } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { layouts, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Collection', section: 'components', category: 'Collections', icon: LayoutGrid,
  description: 'Arrange named sections as a list, a grid, or a mixed-span quilt.', Example,
  defaults: { layout: 'list', columns: 3, gap: 8, empty: false },
  fields: (settings, change) => <>
    <Choice label="Layout" value={settings.layout} choices={layouts} onChange={layout => change({ layout })} />
    <ParameterField kind="range" label="Columns" value={settings.columns} min={1} max={4} step={1} onChange={columns => change({ columns })} />
    <ParameterField kind="range" label="Gap (px)" value={settings.gap} min={0} max={20} step={1} onChange={gap => change({ gap })} />
    <ParameterField kind="toggle" label="Empty collection" value={settings.empty} onChange={empty => change({ empty })} />
  </>,
  thumbnail: () => <div className="screen-art"><strong>Proofs</strong><span>Cover proof</span><span>Endpapers</span></div>,
});
