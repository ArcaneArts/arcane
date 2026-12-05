import { NavigationLinks, type NavigationProps } from './NavigationLinks';

export type BottomTabBarProps = NavigationProps;
export function BottomTabBar(props: BottomTabBarProps) {
  return <NavigationLinks {...props} placement="tabs" />;
}
