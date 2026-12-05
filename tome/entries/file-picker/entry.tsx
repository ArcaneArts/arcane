import { FileUp } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'File Picker', section: 'components', category: 'Inputs', icon: FileUp,
  description: 'Choose or drop a local revision and replace it after review.', Example, defaults: { format: 'PDF' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><strong>Revised proof</strong><small>Choose or drop one PDF</small></div>,
  fields: (settings, change) => <Choice label="Format" value={settings.format}
    choices={['PDF', 'image'] as const} onChange={format => change({ format })} />,
});
