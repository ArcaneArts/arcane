import { SlidersHorizontal } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({
  title: 'Slider', section: 'components', category: 'Inputs', icon: SlidersHorizontal,
  description: 'Adjust ink opacity on a proof with a controlled slider.', Example, defaults: { mode: 'editable' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><span>Ink opacity　65%</span><span className="slider-sample" /></div>,
  fields: (settings, change) => <Choice label="Mode" value={settings.mode}
    choices={['editable', 'locked'] as const} onChange={mode => change({ mode })} />,
});
