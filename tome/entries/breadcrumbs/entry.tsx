import { Breadcrumbs, ParameterField } from '@arcanearts/react';
import { Route } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Breadcrumbs', section: 'components', category: 'Navigation', icon: Route,
  description: 'Return to an ancestor while keeping the current location visible.', Example, defaults: { project: 'Field atlas' },
  thumbnail: () => <Breadcrumbs current="Cover proof" ancestors={[{ label: 'Field atlas', href: '#/screens/project-studio' }]} />,
  fields: (s, change) => <ParameterField kind="text" label="Project name" value={s.project} onChange={project => change({ project })} />,
});
