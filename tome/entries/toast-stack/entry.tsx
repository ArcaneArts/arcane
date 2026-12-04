import { ParameterField } from '@arcanearts/react';
import { Bell } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { placements, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Toast Stack', section: 'components', category: 'Feedback', icon: Bell,
  description: 'Stack dismissible notifications without interrupting the current task.', Example,
  thumbnail: () => <span className="arc-toast">Proof saved</span>,
  defaults: { placement: 'bottom', duration: 5000, persist: true, dismissible: true },
  fields: (settings, change) => <>
    <Choice label="Placement" value={settings.placement} choices={placements} onChange={placement => change({ placement })} />
    <ParameterField kind="toggle" label="Keep until dismissed" value={settings.persist} onChange={persist => change({ persist, dismissible: persist || settings.dismissible })} />
    {!settings.persist && <ParameterField kind="range" label="Duration (ms)" value={settings.duration} min={1000} max={10000} step={500} onChange={duration => change({ duration })} />}
    {!settings.persist && <ParameterField kind="toggle" label="Show dismiss button" value={settings.dismissible} onChange={dismissible => change({ dismissible })} />}
  </>,
});
