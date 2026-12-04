import { ParameterField } from '@arcanearts/react';
import { CalendarClock } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { kinds, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Date Time Dialog', section: 'components', category: 'Overlays', icon: CalendarClock,
  description: 'Choose one date, several dates, a range, or a time.', Example,
  defaults: { kind: 'date', prefill: false, seconds: false },
  fields: (settings, change) => <>
    <Choice label="Selection" value={settings.kind} choices={kinds} onChange={kind => change({ kind })} />
    <ParameterField kind="toggle" label="Prefill" value={settings.prefill} onChange={prefill => change({ prefill })} />
    {settings.kind === 'time' && <ParameterField kind="toggle" label="Include seconds" value={settings.seconds} onChange={seconds => change({ seconds })} />}
  </>,
});
