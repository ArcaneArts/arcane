import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ContextMenu, DropdownMenu } from 'radix-ui';
import { ActionButton, type ActionButtonProps } from './ActionButton';

export type MenuAction = { id: string; label: string; onSelect: () => void; icon?: ReactNode; disabled?: boolean; destructive?: boolean; shortcutKey?: string };
export type MenuActionGroup = { id: string; label?: string; actions: readonly MenuAction[] };
export type ActionMenuProps = {
  label: string;
  groups: readonly MenuActionGroup[];
  icon?: ReactNode;
  iconOnly?: boolean;
  variant?: ActionButtonProps['variant'];
  contextTarget?: ReactNode;
};

export function ActionMenu({ groups, label, icon, iconOnly, variant, contextTarget }: ActionMenuProps) {
  const [contextOpen, setContextOpen] = useState(false);
  const target = useRef<HTMLDivElement>(null);

  function activateShortcut(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.repeat || event.nativeEvent.isComposing) return;
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, [contenteditable=true]')) return;
    const action = groups.flatMap(group => group.actions).find(item => !item.disabled && item.shortcutKey?.toLowerCase() === event.key.toLowerCase());
    if (action) {
      event.preventDefault();
      action.onSelect();
    }
  }

  return <div className="arc-menu-owner" onKeyDown={activateShortcut}>
    {contextTarget && <ContextMenu.Root open={contextOpen} onOpenChange={setContextOpen}>
      <ContextMenu.Trigger asChild>
        <div className="arc-menu-target" ref={target} tabIndex={0} onKeyDown={event => {
          if (event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey)) return;
          event.preventDefault();
          const { left, bottom } = event.currentTarget.getBoundingClientRect();
          event.currentTarget.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: left, clientY: bottom }));
        }}>{contextTarget}</div>
      </ContextMenu.Trigger>
      {contextOpen && <ContextMenu.Portal><div className="arc-menu-wash" aria-hidden="true" /></ContextMenu.Portal>}
      <ContextMenu.Portal>
        <ContextMenu.Content className="arc-menu-panel" aria-label={label} onCloseAutoFocus={event => {
          event.preventDefault(); target.current?.focus({ preventScroll: true });
        }}><MenuRows groups={groups} menu={ContextMenu} /></ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu.Root>}
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild><ActionButton {...{ label, icon, iconOnly, variant }} /></DropdownMenu.Trigger>
      <DropdownMenu.Portal><DropdownMenu.Content className="arc-menu-panel" aria-label={label} align="end" sideOffset={6}>
        <MenuRows groups={groups} menu={DropdownMenu} />
      </DropdownMenu.Content></DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>;
}

function MenuRows({ groups, menu }: { groups: readonly MenuActionGroup[]; menu: typeof ContextMenu | typeof DropdownMenu }) {
  return groups.map(group => <menu.Group key={group.id} className="arc-menu-group" aria-label={group.label}>
    {group.label && <menu.Label className="arc-menu-label">{group.label}</menu.Label>}
    {group.actions.map(action => <menu.Item key={action.id} className="arc-menu-item" disabled={action.disabled}
      data-destructive={action.destructive || undefined} onSelect={action.onSelect}
      aria-keyshortcuts={action.shortcutKey && `Control+${action.shortcutKey} Meta+${action.shortcutKey}`}>
      {action.icon && <span aria-hidden="true">{action.icon}</span>}<span>{action.label}</span>
      {action.shortcutKey && <kbd aria-hidden="true">⌘ / Ctrl {action.shortcutKey.toUpperCase()}</kbd>}
    </menu.Item>)}
  </menu.Group>);
}
