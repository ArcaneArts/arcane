import { ParameterField } from '@arcanearts/react';
import { FileText } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { samples, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Markdown View', section: 'components', category: 'Media', icon: FileText,
  description: 'Read selectable notes, code, tables, and links without rendering raw HTML.', Example,
  defaults: { sample: 'notes', allowImages: false },
  fields: (settings, change) => <>
    <Choice label="Sample" value={settings.sample} choices={samples} onChange={sample => change({ sample })} />
    <ParameterField kind="toggle" label="Load Markdown images" value={settings.allowImages} onChange={allowImages => change({ allowImages })} />
  </>,
  thumbnail: () => <div className="screen-art"><strong>Press notes</strong><span>Check the blue plate.</span></div>,
});
