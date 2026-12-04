import type { ReactNode } from 'react';
import { ActionButton } from './ActionButton';

export type ButtonPanelAction = { id: string; label: string; icon?: ReactNode; onPress: () => void; disabled?: boolean };
export type ButtonPanelProps = { label: string; actions: readonly ButtonPanelAction[]; compact?: boolean };

export function ButtonPanel({ label, actions, compact = false }: ButtonPanelProps) {
  return <div className="arc-button-panel" data-compact={compact} role="group" aria-label={label}>
    {actions.map(action => <ActionButton key={action.id} label={action.label} icon={action.icon} disabled={action.disabled} onClick={action.onPress} />)}
  </div>;
}
