import { EdgeBlur, ParameterField } from '@arcanearts/react';
import { PanelsTopLeft } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { edges, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Edge Blur', section: 'components', category: 'Layout', icon: PanelsTopLeft,
  description: 'Soften scrolling content behind a top or bottom bar.', Example, defaults: { edge: 'top', tint: 58 },
  fields: (settings, change) => <>
    <Choice label="Edge" value={settings.edge} choices={edges} onChange={edge => change({ edge })} />
    <ParameterField kind="range" label="Tint (%)" value={settings.tint} min={20} max={85} step={1} onChange={tint => change({ tint })} />
  </>,
  thumbnail: () => <div className="edge-art"><div><EdgeBlur edge="top" />Production notes</div></div>,
});
