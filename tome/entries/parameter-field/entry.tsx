import { SlidersHorizontal } from 'lucide-react';
import { ParameterField } from '@arcanearts/react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { kinds, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Parameter Field', section: 'components', category: 'Showcase', icon: SlidersHorizontal,
  description: 'Edit one value with a labeled native control.', Example, defaults: { kind: 'range', label: 'Type size' },
  thumbnail: () => <div className="specimen-stack"><strong>Intensity</strong><input type="range" defaultValue={64} /></div>,
  fields: (settings, change) => <>
    <Choice label="Control" value={settings.kind} choices={kinds} onChange={kind => change({ kind })} />
    <ParameterField kind="text" label="Field label" value={settings.label} onChange={label => change({ label })} />
  </> });
