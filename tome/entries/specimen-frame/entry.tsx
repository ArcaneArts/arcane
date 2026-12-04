import { ParameterField } from '@arcanearts/react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { papers, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Specimen Frame', section: 'components', category: 'Showcase', number: 4, paper: 'slate',
  description: 'Give a live example its own working surface.', Example, defaults: { paper: 'vellum', grid: true },
  fields: (settings, change) => <>
    <Choice label="Paper" value={settings.paper} choices={papers} onChange={paper => change({ paper })} />
    <ParameterField kind="toggle" label="Dot grid" value={settings.grid} onChange={grid => change({ grid })} />
  </> });
