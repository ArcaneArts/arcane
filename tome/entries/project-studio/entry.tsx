import { ParameterField } from '@arcanearts/react';
import { PanelsTopLeft, Layers3, Map, BookOpen, Newspaper } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import ReviewQueue from './Example';
import { projects, reviewers } from './projects';

type Settings = { groups: boolean };
const icons: Record<string, typeof Layers3> = { atlas: Map, reader: BookOpen, journal: Newspaper, swatch: Layers3 };
function Example({ groups }: Settings) {
  return <ReviewQueue {...{ projects, reviewers, groups }} projectIcon={id => {
    const Icon = icons[id] ?? Layers3;
    return <Icon size={17} />;
  }} />;
}

export default defineEntry<Settings>({ title: 'Project Studio', section: 'screens', category: 'Navigation', icon: PanelsTopLeft,
  description: 'Switch projects, find a proof and approve it for press.', Example, defaults: { groups: true },
  thumbnail: () => <div className="navigation-thumbnail"><Layers3 size={28} /><div><strong>Field atlas</strong><small>Estuary foldout</small></div></div>,
  fields: (s, change) => <ParameterField kind="toggle" label="Group projects" value={s.groups} onChange={groups => change({ groups })} />,
});
