import { ParameterField } from '@arcanearts/react';
import { Ellipsis } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Action Menu', section: 'components', category: 'Overlays', icon: Ellipsis,
  description: 'Open grouped actions from a button, right-click, or touch and hold.', Example,
  defaults: { context: true, iconOnly: true, variant: 'outline' },
  fields: (settings, change) => <>
    <Choice label="Button style" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <ParameterField kind="toggle" label="Context target" value={settings.context} onChange={context => change({ context })} />
    <ParameterField kind="toggle" label="Icon only" value={settings.iconOnly} onChange={iconOnly => change({ iconOnly })} />
  </>,
});
