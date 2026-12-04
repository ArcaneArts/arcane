import { ParameterField } from '@arcanearts/react';
import { Archive } from 'lucide-react';
import { defineEntry } from '../../src/catalog/model';
import Example, { type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Empty State', section: 'components', category: 'Display', icon: Archive,
  description: 'Explain an empty view and offer a next action.', Example, defaults: { message: 'No drafts yet', showAction: true },
  fields: (settings, change) => <>
    <ParameterField kind="text" label="Message" value={settings.message} onChange={message => change({ message })} />
    <ParameterField kind="toggle" label="Show action" value={settings.showAction} onChange={showAction => change({ showAction })} />
  </>,
  thumbnail: () => <Example message="No drafts yet" showAction={false} />,
});
