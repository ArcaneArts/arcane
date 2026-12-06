import { Fragment, useId, type ReactNode } from 'react';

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

export type SidebarItem = NavigationItem & { children?: readonly NavigationItem[] };

type LinkProps = Omit<NavigationProps, 'items' | 'onNavigate'> & {
  items: readonly SidebarItem[];
  placement: 'sidebar' | 'drawer' | 'tabs';
  rail?: boolean;
} & ({ onNavigate: (id: string) => void; hrefFor?: undefined } | { hrefFor: (id: string) => string; onNavigate?: undefined });

export function NavigationLinks({ placement, rail = false, label = 'Sections', items, activeId, onNavigate, hrefFor }: LinkProps) {
  const id = useId();
  function destination(item: NavigationItem, disclosure?: { expanded: boolean; controls: string }) {
    const current = item.id === activeId;
    const attrs = {
      className: 'arc-action arc-nav-link',
      'aria-current': current ? 'page' as const : undefined,
      'aria-expanded': disclosure?.expanded,
      'aria-controls': disclosure?.controls,
      'aria-label': hasBadge(item) ? `${item.label}, ${item.badge}` : undefined,
    };
    const content = <><span aria-hidden="true" className="arc-nav-icon">{current ? item.activeIcon ?? item.icon : item.icon}</span>
      <span className="arc-nav-label">{item.label}</span>
      {hasBadge(item) && <span className="arc-nav-badge" aria-hidden="true">{item.badge}</span>}</>;
    const link = hrefFor ? <a {...attrs} href={item.disabled ? undefined : hrefFor(item.id)} aria-disabled={item.disabled || undefined}>{content}</a>
      : <button {...attrs} type="button" disabled={item.disabled} onClick={() => {
        if (!current || placement === 'drawer') onNavigate(item.id);
      }}>{content}</button>;
    return rail ? <Tooltip label={item.label} side="right">{link}</Tooltip> : link;
  }

  return <nav className="arc-nav-links" data-placement={placement} data-rail={rail} aria-label={label}>
    {items.map((item, index) => {
      const children = item.children;
      const expanded = activeId === item.id || !!children?.some(child => child.id === activeId);
      const controls = `${id}-${index}`;
      return <Fragment key={item.id}>
        {placement !== 'tabs' && !rail && item.group && items[index - 1]?.group !== item.group &&
          <span className="arc-nav-group">{item.group}</span>}
        {children?.length ? <div className="arc-nav-branch">
          {destination(item, { expanded, controls })}
          <div id={controls} className="arc-nav-children" inert={!expanded} aria-hidden={!expanded || undefined}>
            <div><ul>{children.map(child => <li key={child.id}>{destination(child)}</li>)}</ul></div>
          </div>
        </div> : destination(item)}
      </Fragment>;
    })}
  </nav>;
}

function hasBadge(item: NavigationItem) {
  return item.badge !== undefined && item.badge !== '';
}
