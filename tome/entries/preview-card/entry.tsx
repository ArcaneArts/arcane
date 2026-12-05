import { ParameterField } from '@arcanearts/react';
import { GalleryHorizontalEnd } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Preview Card', section: 'components', category: 'Collections', icon: GalleryHorizontalEnd,
  description: 'Reveal a caption over a preview, then follow its link.', Example,
  defaults: { title: 'Proof Lab', description: 'Compare ink registration against the original proof.' },
  thumbnail: () => <img src="./tome-registration.svg" alt="" />,
  fields: (s, change) => <>
    <ParameterField kind="text" label="Card title" value={s.title} onChange={title => change({ title })} />
    <ParameterField kind="text" label="Caption" value={s.description} onChange={description => change({ description })} />
  </>,
});
