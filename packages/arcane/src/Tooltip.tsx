import type { ReactElement } from 'react';
import { Tooltip as Primitive } from 'radix-ui';

export type TooltipProps = { label: string; children: ReactElement; side?: 'top' | 'right' | 'bottom' | 'left' };
export function Tooltip({ label, children, side = 'top' }: TooltipProps) {
  return <Primitive.Provider delayDuration={300}><Primitive.Root>
    <Primitive.Trigger asChild title="">{children}</Primitive.Trigger>
    <Primitive.Portal><Primitive.Content side={side} sideOffset={6} collisionPadding={8} className="arc-tooltip">
      {label}
    </Primitive.Content></Primitive.Portal>
  </Primitive.Root></Primitive.Provider>;
}
