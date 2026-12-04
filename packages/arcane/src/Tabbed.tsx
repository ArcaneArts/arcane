import type { ReactNode } from 'react';
import { Tabs } from 'radix-ui';

export type TabbedItem = { id: string; label: string; children: ReactNode; disabled?: boolean };
export type TabbedProps = { label: string; items: readonly TabbedItem[]; placement?: 'top' | 'bottom'; keepMounted?: boolean } & (
  | { value: string; onChange: (tab: string) => void; defaultValue?: never }
  | { value?: never; onChange?: (tab: string) => void; defaultValue?: string }
);

export function Tabbed({ label, items, value, defaultValue = items.find(item => !item.disabled)?.id, onChange, placement = 'top', keepMounted = true }: TabbedProps) {
  const list = <Tabs.List className="arc-tabs-list" aria-label={label}>
    {items.map(item => <Tabs.Trigger className="arc-tabs-trigger" key={item.id} value={item.id} disabled={item.disabled}>{item.label}</Tabs.Trigger>)}
  </Tabs.List>;
  return <Tabs.Root className="arc-tabs" value={value} defaultValue={defaultValue} onValueChange={onChange}>
    {placement === 'top' && list}
    {items.map(item => <Tabs.Content forceMount={keepMounted ? true : undefined} className="arc-tabs-panel" key={item.id} value={item.id}>{item.children}</Tabs.Content>)}
    {placement === 'bottom' && list}
  </Tabs.Root>;
}
