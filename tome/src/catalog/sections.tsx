import { Aperture, BookOpen, Boxes, Component, Map, Navigation, PanelsTopLeft, Workflow } from 'lucide-react';
import type { SidebarItem } from '@arcanearts/react';

export const library: SidebarItem[] = [
  { id: '/components', label: 'Components', icon: <Component size={18} />, children: [
    { id: '/components/collection/all', label: 'All components', icon: <Boxes size={16} /> },
    { id: '/components/collection/showcase', label: 'Showcase', icon: <Aperture size={16} /> },
  ] },
  { id: '/screens', label: 'Screens', icon: <PanelsTopLeft size={18} />, children: [
    { id: '/screens/collection/navigation', label: 'Navigation', icon: <Navigation size={16} /> },
    { id: '/screens/collection/workflow', label: 'Workflow', icon: <Workflow size={16} /> },
  ] },
  { id: '/guide', label: 'Field guide', icon: <BookOpen size={18} />, children: [
    { id: '/guide/legacy', label: 'Migration map', icon: <Map size={16} /> },
  ] },
];
