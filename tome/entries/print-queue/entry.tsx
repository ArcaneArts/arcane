import { Printer } from 'lucide-react';
import { ParameterField } from '@arcanearts/react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Print Queue', section: 'screens', category: 'Workflow', icon: Printer,
  description: 'Run a small print job and inspect its progress.', Example, defaults: { copies: 4, spark: true },
  fields: (settings, change) => <>
    <ParameterField kind="range" label="Edition size" min={1} max={12} value={settings.copies} onChange={copies => change({ copies })} />
    <ParameterField kind="toggle" label="Spark" value={settings.spark} onChange={spark => change({ spark })} />
  </> });
