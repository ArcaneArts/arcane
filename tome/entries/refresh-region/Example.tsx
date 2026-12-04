import { useState } from 'react';
import { Collection, RefreshRegion } from '@arcanearts/react';

export type Settings = { refresh: boolean; pagination: boolean; fail: boolean };
const firstPage = ['Cover proof', 'Endpapers'];
const older = ['Colophon', 'First signature', 'Ink drawdown', 'Paper sample'];

export default function Example({ refresh, pagination, fail }: Settings) {
  const [loaded, setLoaded] = useState(0);
  const [revision, setRevision] = useState(0);
  const names = [...(revision > 0 ? [`Revised proof ${revision}`] : []), ...firstPage, ...older.slice(0, loaded)];

  async function wait(signal: AbortSignal) {
    await new Promise<void>(resolve => setTimeout(resolve, 400));
    signal.throwIfAborted();
    if (fail) throw new Error('Sample request failed');
  }

  return <div className="collection-specimen"><RefreshRegion label="Proof feed"
    onRefresh={refresh ? async signal => { await wait(signal); setRevision(value => value + 1); } : undefined}
    onLoadMore={pagination ? async signal => { await wait(signal); setLoaded(value => value + 2); } : undefined}
    hasMore={loaded < older.length}>
    <Collection label="Proof records" groups={[{ id: 'proofs', title: 'Proofs', items: names.map(name => ({ id: name,
      content: <span className="collection-sample-row">{name}</span> })) }]} />
  </RefreshRegion></div>;
}
