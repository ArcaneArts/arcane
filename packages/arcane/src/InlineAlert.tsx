import type { ReactNode } from 'react';
import { Button } from './Button';

export type InlineAlertProps = {
  children: ReactNode;
  tone?: 'info' | 'error';
  announcement?: 'polite' | 'assertive';
  action?: { label: string; onClick: () => void };
};
export function InlineAlert({ children, tone = 'info', announcement = 'polite', action }: InlineAlertProps) {
  return <div className="arc-inline-alert" data-tone={tone}>
    <div role={announcement === 'assertive' ? 'alert' : 'status'}>{children}</div>
    {action && <Button variant="inline" {...action} />}
  </div>;
}
