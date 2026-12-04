import { useState, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';
import { AdaptiveDialog } from './AdaptiveDialog';
import { ScreenLayout, type ScreenLayoutProps } from './ScreenLayout';

export type NavigationItem = {
  id: string;
  label: string;
  icon: ReactNode;
  activeIcon?: ReactNode;
  disabled?: boolean;
};

export type AdaptiveNavigationProps = Pick<ScreenLayoutProps, 'children' | 'mode' | 'tint'> & {
  title: string;
  label?: string;
  items: readonly NavigationItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  wide?: 'sidebar' | 'rail' | 'drawer';
  narrow?: 'tabs' | 'drawer';
  side?: 'start' | 'end';
  actions?: ReactNode;
  sidebarHeader?: ReactNode;
  sidebarFooter?: ReactNode;
};

export function AdaptiveNavigation({ title, label = 'Sections', items, activeId, onNavigate, children, actions,
  wide = 'sidebar', narrow = 'tabs', side = 'start', sidebarHeader, sidebarFooter, mode, tint }: AdaptiveNavigationProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const rail = wide === 'rail' || collapsed;

  function links(placement: 'sidebar' | 'tabs' | 'drawer') {
    return <nav className="arc-nav-links" data-placement={placement} aria-label={label}>
      {items.map(item => <button key={item.id} type="button" className="arc-action arc-nav-link"
        aria-current={activeId === item.id ? 'page' : undefined} disabled={item.disabled}
        title={placement === 'sidebar' && rail ? item.label : undefined}
        onClick={() => {
          if (placement === 'drawer') setOpen(false);
          if (activeId !== item.id) onNavigate(item.id);
        }}>
        <span aria-hidden="true">{activeId === item.id ? item.activeIcon ?? item.icon : item.icon}</span>
        <span className="arc-nav-label">{item.label}</span>
      </button>)}
    </nav>;
  }

  return <div className="arc-nav" data-wide={wide} data-narrow={narrow} data-side={side} data-rail={rail}>
    <ScreenLayout label={title} mode={mode} tint={tint}
      header={<div className="arc-nav-header">
        {wide === 'sidebar' && <span className="arc-nav-toggle"><ActionButton label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          icon={<NavigationIcon sidebar />} iconOnly onClick={() => setCollapsed(value => !value)} /></span>}
        {(wide === 'drawer' || narrow === 'drawer') && <span className="arc-nav-menu">
          <AdaptiveDialog open={open} onOpenChange={setOpen} title={label} description="Choose a section."
            trigger={<ActionButton label={`Open ${label.toLowerCase()}`} icon={<NavigationIcon />} iconOnly />}>
            {sidebarHeader}{links('drawer')}{sidebarFooter}
          </AdaptiveDialog>
        </span>}
        <span className="arc-nav-title">{title}</span>{actions}
      </div>}
      sidebar={wide !== 'drawer' ? <div className="arc-nav-sidebar">
        {sidebarHeader && <div className="arc-nav-sidebar-extra">{sidebarHeader}</div>}
        {links('sidebar')}
        {sidebarFooter && <div className="arc-nav-sidebar-extra">{sidebarFooter}</div>}
      </div> : undefined}
      footer={narrow === 'tabs' ? links('tabs') : undefined}>
      {children}
    </ScreenLayout>
  </div>;
}

function NavigationIcon({ sidebar }: { sidebar?: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    {sidebar ? <><rect x="3" y="4" width="14" height="12" rx="2" /><path d="M8 4v12" /></> : <path d="M4 6h12M4 10h12M4 14h12" />}
  </svg>;
}
