import { ParameterField } from '@arcanearts/react';
import { Image } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { fits, sources, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Image View', section: 'components', category: 'Media', icon: Image,
  description: 'Show a preview while an image loads and keep its space on failure.', Example,
  defaults: { fit: 'cover', source: 'proof', preview: true, hideOnError: false },
  fields: (settings, change) => <>
    <Choice label="Fit" value={settings.fit} choices={fits} onChange={fit => change({ fit })} />
    <Choice label="Source" value={settings.source} choices={sources} onChange={source => change({ source })} />
    <ParameterField kind="toggle" label="Blurred preview" value={settings.preview} onChange={preview => change({ preview })} />
    <ParameterField kind="toggle" label="Hide on error" value={settings.hideOnError} onChange={hideOnError => change({ hideOnError })} />
  </>,
  thumbnail: () => <div className="screen-art"><span>◉ Registration target</span></div>,
});
