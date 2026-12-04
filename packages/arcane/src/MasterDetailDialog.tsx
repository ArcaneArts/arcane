import { useId, useRef, useState, type ReactNode } from 'react';
import { AdaptiveDialog, type AdaptiveDialogProps } from './AdaptiveDialog';
import { ActionButton } from './ActionButton';

export type MasterDetailItem = { id: string; label: string; description?: string; icon?: ReactNode; children: ReactNode };
export type MasterDetailDialogProps = Pick<AdaptiveDialogProps, 'title' | 'description' | 'open' | 'onOpenChange' | 'trigger'> & {
  items: readonly MasterDetailItem[];
  initialItem?: string;
  hideSingle?: boolean;
};

export function MasterDetailDialog({ items, initialItem, hideSingle = true, ...dialog }: MasterDetailDialogProps) {
  return <AdaptiveDialog {...dialog}><MasterDetailBody {...{ items, initialItem, hideSingle }} /></AdaptiveDialog>;
}

function MasterDetailBody({ items, initialItem, hideSingle }: Pick<MasterDetailDialogProps, 'items' | 'initialItem' | 'hideSingle'>) {
  const [selected, setSelected] = useState(initialItem);
  const [showDetail, setShowDetail] = useState(false);
  const current = items.find(item => item.id === selected) ?? items[0];
  const single = hideSingle && items.length === 1;
  const focusNext = useRef<'title' | 'list' | null>(null);
  const id = useId();

  function focus(node: HTMLElement | null, target: 'title' | 'list') {
    if (!node || focusNext.current !== target) return;
    focusNext.current = null;
    node.focus();
  }

  return current ? <div className="arc-master-detail" data-single={single} data-show-detail={showDetail}>
    {!single && <nav aria-label="Details list" className="arc-master-list">
      {items.map(item => <button type="button" className="arc-master-item" aria-current={item === current ? 'true' : undefined} key={item.id}
        ref={item === current ? node => focus(node, 'list') : undefined} onClick={() => {
          if (matchMedia('(max-width: 640px)').matches) focusNext.current = 'title';
          setSelected(item.id); setShowDetail(true);
        }}>
        {item.icon && <span aria-hidden="true">{item.icon}</span>}<span>{item.label}{item.description && <small>{item.description}</small>}</span>
      </button>)}
    </nav>}
    <section aria-labelledby={id} className="arc-master-panel">
      {!single && <ActionButton className="arc-master-back" label="Back to list" onClick={() => { focusNext.current = 'list'; setShowDetail(false); }} />}
      <h3 id={id} tabIndex={-1} ref={node => focus(node, 'title')}>{current.label}</h3>
      <div key={current.id}>{current.children}</div>
    </section>
  </div> : <p>No details available.</p>;
}
