import { useId, useRef, useState, type ReactNode } from 'react';
import { ActionButton } from './ActionButton';
import type { ButtonPanelAction } from './ButtonPanel';

export type FloatingActionsProps = { label: string; icon?: ReactNode; actions: readonly ButtonPanelAction[]; direction?: 'up' | 'left' };

export function FloatingActions({ label, icon, actions, direction = 'up' }: FloatingActionsProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); trigger.current?.focus(); }

  return <div className="arc-floating-actions" data-direction={direction} data-arc-escape-local={open ? '' : undefined}
    onKeyDown={event => { if (open && event.key === 'Escape') { event.preventDefault(); close(); } }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <ActionButton label={label} icon={icon} variant="solid" ref={trigger} aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)} />
    <div id={id} role="group" aria-label={label} className="arc-floating-group" hidden={!open}>
      {actions.map(action => <ActionButton key={action.id} label={action.label} icon={action.icon} disabled={action.disabled} onClick={() => {
        close(); action.onPress();
      }} />)}
    </div>
  </div>;
}
