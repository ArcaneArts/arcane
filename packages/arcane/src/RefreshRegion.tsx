import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';

type Loader = (signal: AbortSignal) => void | Promise<void>;
type Edge = 'top' | 'bottom';
type LoadState = { edge: Edge; status: 'pending' | 'done' | 'error' };

export type RefreshRegionProps = {
  label: string;
  onRefresh?: Loader;
  onLoadMore?: Loader;
  refreshLabel?: string;
  loadMoreLabel?: string;
  hasMore?: boolean;
  children: ReactNode;
};

export function RefreshRegion({ label, onRefresh, onLoadMore, refreshLabel = 'Refresh', loadMoreLabel = 'Load more',
  hasMore = true, children }: RefreshRegionProps) {
  const request = useRef<AbortController | null>(null);
  const [state, setState] = useState<LoadState | null>(null);
  const busy = state?.status === 'pending';
  useEffect(() => () => request.current?.abort(), []);

  async function load(edge: Edge, action: Loader) {
    if (request.current || edge === 'bottom' && !hasMore) return;
    const controller = new AbortController();
    request.current = controller;
    setState({ edge, status: 'pending' });
    try {
      await action(controller.signal);
      if (!controller.signal.aborted) setState({ edge, status: 'done' });
    } catch {
      if (!controller.signal.aborted) setState({ edge, status: 'error' });
    } finally {
      request.current = null;
    }
  }

  function control(edge: Edge, action: Loader, text: string) {
    const current = state?.edge === edge ? state.status : null;
    return <div className="arc-refresh-control">
      <ActionButton variant="outline" label={text} aria-disabled={busy || edge === 'bottom' && !hasMore}
        onClick={() => void load(edge, action)} />
      <span role="status" data-error={current === 'error' || undefined}>
        {current === 'pending' ? 'Loading…' : current === 'error' ? 'Could not load. Try again.' :
          edge === 'bottom' && !hasMore ? 'No more items.' : current === 'done' ? 'Updated.' : ''}
      </span>
    </div>;
  }

  return <div className="arc-refresh" role="region" aria-label={label}>
    {onRefresh && control('top', onRefresh, refreshLabel)}
    <div aria-busy={busy}>{children}</div>
    {onLoadMore && control('bottom', onLoadMore, loadMoreLabel)}
  </div>;
}
