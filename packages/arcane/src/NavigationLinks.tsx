import { Fragment, type ReactNode } from 'react';

import { Tooltip } from './Tooltip';

export type NavigationItem = {
  id: string;
  label: string;
  icon: ReactNode;
  activeIcon?: ReactNode;
  /** Consecutive destinations with the same group share a sidebar or drawer label. */
  group?: string;
  disabled?: boolean;
  /** A short count or status read as part of the name, such as unread messages. */
  badge?: string | number;
};

export type NavigationProps = {
  label?: string;
  items: readonly NavigationItem[];
  activeId: string;
  onNavigate: (id: string) => void;
};

export function NavigationLinks({ placement, rail = false, label = 'Sections', items, activeId, onNavigate }:
  NavigationProps & { placement: 'sidebar' | 'drawer' | 'tabs'; rail?: boolean }) {
  return <nav className="arc-nav-links" data-placement={placement} data-rail={rail} aria-label={label}>
    {items.map((item, index) => {
      const link = <button type="button" className="arc-action arc-nav-link"
        aria-current={activeId === item.id ? 'page' : undefined} disabled={item.disabled}
        aria-label={hasBadge(item) ? `${item.label}, ${item.badge}` : undefined} onClick={() => { if (activeId !== item.id || placement === 'drawer') onNavigate(item.id); }}>
        <span aria-hidden="true">{activeId === item.id ? item.activeIcon ?? item.icon : item.icon}</span>
        <span className="arc-nav-label">{item.label}</span>
        {hasBadge(item) && <span className="arc-nav-badge" aria-hidden="true">{item.badge}</span>}
      </button>;
      return <Fragment key={item.id}>
        {placement !== 'tabs' && !rail && item.group && items[index - 1]?.group !== item.group &&
          <span className="arc-nav-group">{item.group}</span>}
        {rail ? <Tooltip label={item.label} side="right">{link}</Tooltip> : link}
      </Fragment>;
    })}
  </nav>;
}

function hasBadge(item: NavigationItem) {
  return item.badge !== undefined && item.badge !== '';
}
