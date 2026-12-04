import type { ComponentPropsWithRef, ReactNode } from 'react';

export type ActionButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  label: string;
  icon?: ReactNode;
  iconOnly?: boolean;
  variant?: 'solid' | 'outline' | 'quiet' | 'inline';
};

export function ActionButton({ label, icon, iconOnly = false, variant = 'quiet', type = 'button', className, ...props }: ActionButtonProps) {
  return <button {...props} className={className ? `arc-action ${className}` : 'arc-action'} data-variant={variant}
    data-icon-only={iconOnly} type={type} aria-label={iconOnly ? label : props['aria-label']} title={props.title ?? (iconOnly ? label : undefined)}>
    {icon && <span aria-hidden="true">{icon}</span>}{!iconOnly && label}
  </button>;
}
