import { ParameterField } from '@arcanearts/react';
import { ListOrdered } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { modes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Reorderable List', section: 'components', category: 'Collections', icon: ListOrdered,
  description: 'Move or swap rows, with drag handles and accessible move controls.', Example,
  defaults: { mode: 'move', locked: true, drag: true },
  fields: (settings, change) => <>
    <Choice label="Reorder mode" value={settings.mode} choices={modes} onChange={mode => change({ mode })} />
    <ParameterField kind="toggle" label="Lock first signature" value={settings.locked} onChange={locked => change({ locked })} />
    <ParameterField kind="toggle" label="Desktop drag handles" value={settings.drag} onChange={drag => change({ drag })} />
  </>,
  thumbnail: () => <div className="screen-art"><span>⠿ Cover proof</span><span>⠿ Endpapers</span></div>,
});
