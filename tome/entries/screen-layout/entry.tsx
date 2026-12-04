import { ParameterField } from '@arcanearts/react';
import { PanelTop } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Screen Layout', section: 'components', category: 'Layout', icon: PanelTop,
  description: 'Frame a scrollable or fill-height body with pinned controls.', Example,
  defaults: { mode: 'scroll', footer: true, sidebar: false, tint: 68 },
  fields: (settings, change) => <>
    <Choice label="Body mode" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="toggle" label="Footer" value={settings.footer} onChange={footer => change({ footer })} />
    <ParameterField kind="toggle" label="Sidebar" value={settings.sidebar} onChange={sidebar => change({ sidebar })} />
    <ParameterField kind="range" label="Bar tint (%)" value={settings.tint} min={20} max={90} step={1} onChange={tint => change({ tint })} />
  </>,
  thumbnail: () => <div className="screen-art"><strong>Production schedule</strong><span>01 · Typesetting</span><span>02 · Proofing</span></div>,
});
