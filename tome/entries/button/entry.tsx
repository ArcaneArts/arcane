import { ParameterField, Button } from '@arcanearts/react';
import { MousePointerClick, Send } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { secondaryStyles, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Button', section: 'components', category: 'Inputs', icon: MousePointerClick,
  description: 'Run a primary, secondary, or icon-only command.', Example,
  defaults: { secondary: 'outline', offline: false, iconOnly: true },
  thumbnail: () => <div className="specimen-actions"><Button label="Send reply" variant="solid" icon={<Send size={15} />} /><Button label="Save draft" variant="outline" /></div>,
  fields: (settings, change) => <>
    <Choice label="Secondary style" value={settings.secondary} choices={secondaryStyles} onChange={secondary => change({ secondary })} />
    <ParameterField kind="toggle" label="Offline (disable Send)" value={settings.offline} onChange={offline => change({ offline })} />
    <ParameterField kind="toggle" label="Icon-only toggle" value={settings.iconOnly} onChange={iconOnly => change({ iconOnly })} />
  </>,
});
