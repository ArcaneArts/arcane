import type { ReactNode } from 'react';
import { NavigationLinks, type NavigationProps } from './NavigationLinks';

export type SidebarProps = NavigationProps & { rail?: boolean; header?: ReactNode; footer?: ReactNode };
export function Sidebar({ rail = false, header, footer, ...nav }: SidebarProps) {
  return <div className="arc-nav-sidebar" data-rail={rail}>
    {header && <div className="arc-nav-sidebar-extra">{header}</div>}
    <NavigationLinks {...nav} placement="sidebar" rail={rail} />
    {footer && <div className="arc-nav-sidebar-extra">{footer}</div>}
  </div>;
}
