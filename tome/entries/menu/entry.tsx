import { ParameterField } from '@arcanearts/react';
import { Ellipsis } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Menu', section: 'components', category: 'Overlays', icon: Ellipsis,
  description: 'Open one set of actions from a More button, right-click, or touch and hold.', Example,
  defaults: { context: true, iconOnly: true, variant: 'quiet' },
  thumbnail: () => <div className="specimen-stack specimen-paper"><span>Mark as read</span><span>Move to archive</span><span>Star message</span></div>,
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Context gestures on the message" value={settings.context} onChange={context => change({ context })} />
    <ParameterField kind="toggle" label="Icon-only button" value={settings.iconOnly} onChange={iconOnly => change({ iconOnly })} />
    <Choice label="Button style" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
  </>,
});
