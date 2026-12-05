import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ContextMenu, DropdownMenu } from 'radix-ui';
import { Button, type ButtonProps } from './Button';

export type MenuAction = { id: string; label: string; onSelect: () => void; icon?: ReactNode; disabled?: boolean; destructive?: boolean; shortcutKey?: string };
export type MenuActionGroup = { id: string; label?: string; actions: readonly MenuAction[] };
export type MenuProps = {
  label: string;
  groups: readonly MenuActionGroup[];
  icon?: ReactNode;
  iconOnly?: boolean;
  variant?: ButtonProps['variant'];
  contextTarget?: ReactNode;
};
export type MenuTargetProps = {
  label: string;
  groups: readonly MenuActionGroup[];
  children: ReactNode;
  /** Make the area itself a tab stop. Leave off when it already holds focusable controls, such as a list row. */
  focusable?: boolean;
  className?: string;
};

function runShortcut(groups: readonly MenuActionGroup[], event: KeyboardEvent) {
  if (event.defaultPrevented || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.repeat || event.nativeEvent.isComposing) return;
  if (event.target instanceof HTMLElement && event.target.closest('input, textarea, [contenteditable=true]')) return;
  const action = groups.flatMap(group => group.actions).find(item => !item.disabled && item.shortcutKey?.toLowerCase() === event.key.toLowerCase());
  if (action) {
    event.preventDefault();
    action.onSelect();
  }
}

/** Opens the same actions as a `Menu` by right-click, touch and hold, Shift+F10 or the Context Menu key anywhere inside it. */
export function MenuTarget({ label, groups, children, focusable = false, className }: MenuTargetProps) {
  const [open, setOpen] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  return <ContextMenu.Root open={open} onOpenChange={next => {
    if (next) returnFocus.current = document.activeElement instanceof HTMLElement && area.current?.contains(document.activeElement) ? document.activeElement : null;
    setOpen(next);
  }}>
    <ContextMenu.Trigger asChild>
      <div className={className ? `arc-menu-area ${className}` : 'arc-menu-area'} ref={area} tabIndex={focusable ? 0 : undefined}
        onKeyDown={event => {
          runShortcut(groups, event);
          if (event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey)) return;
          if (event.target instanceof HTMLElement && event.target.closest('input, textarea, [contenteditable=true]')) return;
          event.preventDefault();
          const source = event.target instanceof HTMLElement ? event.target : event.currentTarget;
          const { left, bottom } = source.getBoundingClientRect();
          event.currentTarget.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: left, clientY: bottom }));
        }}>{children}</div>
    </ContextMenu.Trigger>
    {open && <ContextMenu.Portal><div className="arc-menu-wash" aria-hidden="true" /></ContextMenu.Portal>}
    <ContextMenu.Portal>
      <ContextMenu.Content className="arc-menu-panel" aria-label={label} onCloseAutoFocus={event => {
        event.preventDefault();
        const destination = returnFocus.current?.isConnected ? returnFocus.current : area.current;
        destination?.focus({ preventScroll: true });
      }}><MenuRows groups={groups} menu={ContextMenu} /></ContextMenu.Content>
    </ContextMenu.Portal>
  </ContextMenu.Root>;
}

export function Menu({ groups, label, icon, iconOnly, variant, contextTarget }: MenuProps) {
  return <div className="arc-menu-owner" onKeyDown={event => runShortcut(groups, event)}>
    {contextTarget && <MenuTarget label={label} groups={groups} focusable className="arc-menu-target">{contextTarget}</MenuTarget>}
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild><Button {...{ label, icon, iconOnly, variant }} /></DropdownMenu.Trigger>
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
