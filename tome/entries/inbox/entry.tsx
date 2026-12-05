import { ParameterField } from '@arcanearts/react';
import { Inbox } from 'lucide-react';
import { Choice, defineEntry } from '../../src/catalog/model';
import Example, { narrowModes, type Settings } from './Example';

export default defineEntry<Settings>({ title: 'Inbox', section: 'screens', category: 'Mail',
  icon: Inbox, description: 'Switch folders, filter and search messages, open one, and file it from a row menu.', Example,
  defaults: { previews: true, counts: true, emptyInbox: false, narrow: 'tabs' },
  fields: (settings, change) => <>
    <ParameterField kind="toggle" label="Message previews" value={settings.previews} onChange={previews => change({ previews })} />
    <ParameterField kind="toggle" label="Unread count" value={settings.counts} onChange={counts => change({ counts })} />
    <ParameterField kind="toggle" label="Start with an empty inbox" value={settings.emptyInbox} onChange={emptyInbox => change({ emptyInbox })} />
    <Choice label="Phone navigation" value={settings.narrow} choices={narrowModes} onChange={narrow => change({ narrow })} />
  </>,
  thumbnail: () => <div className="screen-art inbox-art">
    <span><b>Inbox</b><i>2</i></span><span>Starred</span><span>Archive</span>
    <div><strong>Mara Lin</strong><small>Thursday proofs</small><strong>Theo Park</strong><small>Studio booking</small><em>Northside Print</em><small>Invoice 2041</small></div>
  </div>,
});
