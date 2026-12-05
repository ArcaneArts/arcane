import { useSyncExternalStore, type ReactElement, type ReactNode } from 'react';
import { Popover as Primitive } from 'radix-ui';
import { AdaptiveDialog } from './AdaptiveDialog';

const phoneQuery = '(max-width: 640px)';
function subscribe(change: () => void) {
  const media = window.matchMedia(phoneQuery);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
}

export type PopoverProps = {
  title: string; description: string; trigger: ReactElement; children: ReactNode;
  open: boolean; onOpenChange: (open: boolean) => void;
  align?: 'start' | 'center' | 'end';
};

export function Popover({ title, description, trigger, children, open, onOpenChange, align = 'end' }: PopoverProps) {
  const phone = useSyncExternalStore(subscribe, () => window.matchMedia(phoneQuery).matches, () => false);
  if (phone) return <AdaptiveDialog {...{ title, description, trigger, open, onOpenChange }} placement="bottom">{children}</AdaptiveDialog>;
  return <Primitive.Root open={open} onOpenChange={onOpenChange} modal>
    <Primitive.Trigger asChild>{trigger}</Primitive.Trigger>
    <Primitive.Portal><Primitive.Content className="arc-popover" aria-label={title} align={align} sideOffset={6}
      collisionPadding={10} onEscapeKeyDown={event => {
        if (event.target instanceof Element && event.target.closest('[data-arc-escape-local]')) event.preventDefault();
      }}>
      <strong>{title}</strong><p>{description}</p>{children}
    </Primitive.Content></Primitive.Portal>
  </Primitive.Root>;
}
