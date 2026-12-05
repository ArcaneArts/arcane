import { ParameterField } from '@arcanearts/react';
import { Aperture } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { filters, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Proof Lab', section: 'screens', category: 'Media', icon: Aperture,
  description: 'Compare a filtered registration proof with its original, inspect notes, and run a check.', Example,
  defaults: { filter: 'rgb', glass: true, motion: true },
  fields: (settings, change) => <>
    <Choice label="Proof filter" choices={filters} value={settings.filter} onChange={filter => change({ filter })} />
    <ParameterField kind="toggle" label="Glass controls" value={settings.glass} onChange={glass => change({ glass })} />
    <ParameterField kind="toggle" label="Animated indicator" value={settings.motion} onChange={motion => change({ motion })} />
  </>,
  thumbnail: () => <img width="320" height="120" src="./tome-registration.svg" alt="" />,
});
