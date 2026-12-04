import { ParameterField } from '@arcanearts/react';
import { AlignHorizontalSpaceAround } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Gutter', section: 'components', category: 'Layout', icon: AlignHorizontalSpaceAround,
  description: 'Give content responsive, logical inline padding.', Example, defaults: { enabled: true, width: 360 },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Enabled" value={settings.enabled} onChange={enabled => change({ enabled })} />
    <ParameterField kind="range" label="Container width" value={settings.width} min={160} max={520} step={10} onChange={width => change({ width })} />
  </>,
});
