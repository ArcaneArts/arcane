import type { ReactNode } from 'react';

export type NavigationItem = {
  id: string;
  label: string;
  icon: ReactNode;
  activeIcon?: ReactNode;
  disabled?: boolean;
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
    {items.map(item => <button key={item.id} type="button" className="arc-action arc-nav-link"
      aria-current={activeId === item.id ? 'page' : undefined} disabled={item.disabled}
      title={rail ? item.label : undefined} onClick={() => { if (activeId !== item.id || placement === 'drawer') onNavigate(item.id); }}>
      <span aria-hidden="true">{activeId === item.id ? item.activeIcon ?? item.icon : item.icon}</span>
      <span className="arc-nav-label">{item.label}</span>
    </button>)}
  </nav>;
}
