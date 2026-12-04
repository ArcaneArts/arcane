import { ParameterField } from '@arcanearts/react';
import { MessagesSquare } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { states, variants, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Thread View', section: 'components', category: 'Communication', icon: MessagesSquare,
  description: 'Read grouped messages, review them, and send a reply.', Example,
  defaults: { variant: 'bubbles', state: 'conversation', groupMinutes: 5, maxLength: 140 },
  fields: (settings, change) => <>
    <Choice label="Message style" value={settings.variant} choices={variants} onChange={variant => change({ variant })} />
    <Choice label="Thread state" value={settings.state} choices={states} onChange={state => change({ state })} />
    <ParameterField kind="range" label="Group within (minutes)" value={settings.groupMinutes} min={0} max={10} step={1} onChange={groupMinutes => change({ groupMinutes })} />
    <ParameterField kind="range" label="Maximum message length" value={settings.maxLength} min={10} max={280} step={10} onChange={maxLength => change({ maxLength })} />
  </>,
  thumbnail: () => <div className="screen-art thread-art"><span>Blue plate is ready.</span><span>I’ll check the marks.</span></div>,
});
