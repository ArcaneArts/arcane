import type { ReactNode } from 'react';

export type ButtonPanelAction = { id: string; label: string; icon?: ReactNode; onPress: () => void; disabled?: boolean };
export type ButtonPanelProps = { label: string; actions: readonly ButtonPanelAction[]; compact?: boolean };

export function ButtonPanel({ label, actions, compact = false }: ButtonPanelProps) {
  return <div className="arc-button-panel" data-compact={compact} role="group" aria-label={label}>
    {actions.map(action => <button className="arc-action" key={action.id} type="button" disabled={action.disabled} onClick={action.onPress}>
      {action.icon && <span aria-hidden="true">{action.icon}</span>}{action.label}
    </button>)}
  </div>;
}
