import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from './Button';
import { AdaptiveDialog } from './AdaptiveDialog';
import { ScreenLayout, type ScreenLayoutProps } from './ScreenLayout';

import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';
import { BottomTabBar } from './BottomTabBar';
import { NavigationLinks, type NavigationProps, type SidebarItem } from './NavigationLinks';

export type AdaptiveNavigationProps = Pick<ScreenLayoutProps, 'children' | 'mode' | 'tint'> & Omit<NavigationProps, 'items'> & {
  items: readonly SidebarItem[];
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

  const nested = items.some(item => item.children?.length);
  const parent = items.find(item => item.id === activeId || item.children?.some(child => child.id === activeId));
  const pane = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (nested && pane.current) pane.current.scrollTop = 0;
  }, [activeId, nested]);
  const nav = { label, items, activeId, onNavigate };

  return <div className="arc-nav" data-nested={nested || undefined} data-wide={wide} data-narrow={narrow} data-side={side} data-rail={rail}>
    <ScreenLayout paneRef={pane} label={title} mode={mode} tint={tint}
      header={<TopBar title={title} actions={actions} leading={<>
        {wide === 'sidebar' && <span className="arc-nav-toggle"><Button label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          icon={<NavigationIcon sidebar />} iconOnly onClick={() => setCollapsed(value => !value)} /></span>}
        {(wide === 'drawer' || narrow === 'drawer' || nested) && <span className="arc-nav-menu">
          <AdaptiveDialog open={open} onOpenChange={setOpen} title={label} description="Choose a section."
            trigger={<Button label={`Open ${label.toLowerCase()}`} icon={<NavigationIcon />} iconOnly />}>
            {sidebarHeader}<NavigationLinks {...nav} placement="drawer" onNavigate={id => { setOpen(false); if (id !== activeId) onNavigate(id); }} />{sidebarFooter}
          </AdaptiveDialog>
        </span>}
      </>} />}
      sidebar={wide !== 'drawer' ? <Sidebar {...nav} rail={rail} header={sidebarHeader} footer={sidebarFooter} /> : undefined}
      footer={narrow === 'tabs' ? <BottomTabBar {...nav} items={nested && parent ?
        [{ id: parent.id, label: parent.label, icon: parent.icon, activeIcon: parent.activeIcon, disabled: parent.disabled, badge: parent.badge }, ...parent.children ?? []] : items} /> : undefined}>
      {nested ? <div key={activeId} className="arc-screen-enter">{children}</div> : children}
    </ScreenLayout>
  </div>;
}

function NavigationIcon({ sidebar }: { sidebar?: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    {sidebar ? <><rect x="3" y="4" width="14" height="12" rx="2" /><path d="M8 4v12" /></> : <path d="M4 6h12M4 10h12M4 14h12" />}
  </svg>;
}
