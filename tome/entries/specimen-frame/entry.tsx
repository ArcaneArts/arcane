import { Frame } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { patterns, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Specimen Frame', section: 'components', category: 'Showcase', icon: Frame,
  description: 'Isolate a live example on a preview surface.', Example, defaults: { pattern: 'plain' },
  fields: (settings, change) => <Choice label="Pattern" value={settings.pattern} choices={patterns} onChange={pattern => change({ pattern })} /> });
