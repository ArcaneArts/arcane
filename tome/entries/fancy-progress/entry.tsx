import { Activity } from 'lucide-react';
import { ParameterField } from '@arcanearts/react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Fancy Progress', section: 'components', category: 'Feedback', icon: Activity,
  description: 'Show measured progress or an ongoing task.', Example, defaults: { percent: 64, thickness: 7, spark: true, indeterminate: false },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Indeterminate" value={settings.indeterminate} onChange={indeterminate => change({ indeterminate })} />
    {!settings.indeterminate && <ParameterField kind="range" label="Progress (%)" min={0} max={100} value={settings.percent} onChange={percent => change({ percent })} />}
    <ParameterField kind="range" label="Thickness (px)" min={2} max={18} value={settings.thickness} onChange={thickness => change({ thickness })} />
    <ParameterField kind="toggle" label="Spark" value={settings.spark} onChange={spark => change({ spark })} />
  </> });
