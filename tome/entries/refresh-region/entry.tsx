import { ParameterField } from '@arcanearts/react';
import { RefreshCw } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Refresh Region', section: 'components', category: 'Collections', icon: RefreshCw,
  description: 'Refresh or page a collection with real pending, retry, and end states.', Example,
  defaults: { refresh: true, pagination: true, fail: false },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Refresh from top" value={settings.refresh} onChange={refresh => change({ refresh })} />
    <ParameterField kind="toggle" label="Load from bottom" value={settings.pagination} onChange={pagination => change({ pagination })} />
    <ParameterField kind="toggle" label="Simulate failure" value={settings.fail} onChange={fail => change({ fail })} />
  </>,
  thumbnail: () => <div className="screen-art"><strong>Proof feed</strong><span>Load more</span></div>,
});
