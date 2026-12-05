import { useState, type ReactNode } from 'react';
import { Button } from './Button';
import { AdaptiveDialog } from './AdaptiveDialog';
import { ScreenLayout, type ScreenLayoutProps } from './ScreenLayout';

import { Sidebar } from './Sidebar';
import { BottomTabBar } from './BottomTabBar';
import { NavigationLinks, type NavigationProps } from './NavigationLinks';

export type AdaptiveNavigationProps = Pick<ScreenLayoutProps, 'children' | 'mode' | 'tint'> & NavigationProps & {
  title: string;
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

  const nav = { label, items, activeId, onNavigate };

  return <div className="arc-nav" data-wide={wide} data-narrow={narrow} data-side={side} data-rail={rail}>
    <ScreenLayout label={title} mode={mode} tint={tint}
      header={<div className="arc-nav-header">
        {wide === 'sidebar' && <span className="arc-nav-toggle"><Button label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          icon={<NavigationIcon sidebar />} iconOnly onClick={() => setCollapsed(value => !value)} /></span>}
        {(wide === 'drawer' || narrow === 'drawer') && <span className="arc-nav-menu">
          <AdaptiveDialog open={open} onOpenChange={setOpen} title={label} description="Choose a section."
            trigger={<Button label={`Open ${label.toLowerCase()}`} icon={<NavigationIcon />} iconOnly />}>
            {sidebarHeader}<NavigationLinks {...nav} placement="drawer" onNavigate={id => { setOpen(false); if (id !== activeId) onNavigate(id); }} />{sidebarFooter}
          </AdaptiveDialog>
        </span>}
        <span className="arc-nav-title">{title}</span>{actions}
      </div>}
      sidebar={wide !== 'drawer' ? <Sidebar {...nav} rail={rail} header={sidebarHeader} footer={sidebarFooter} /> : undefined}
      footer={narrow === 'tabs' ? <BottomTabBar {...nav} /> : undefined}>
      {children}
    </ScreenLayout>
  </div>;
}

function NavigationIcon({ sidebar }: { sidebar?: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    {sidebar ? <><rect x="3" y="4" width="14" height="12" rx="2" /><path d="M8 4v12" /></> : <path d="M4 6h12M4 10h12M4 14h12" />}
  </svg>;
}
