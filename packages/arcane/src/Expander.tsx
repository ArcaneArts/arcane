import * as Collapsible from '@radix-ui/react-collapsible';
import type { ReactNode } from 'react';

export type ExpanderProps = {
  title: string;
  children: ReactNode;
  leading?: ReactNode;
  disabled?: boolean;
} & ({ open: boolean; onOpenChange: (open: boolean) => void; defaultOpen?: never }
  | { open?: never; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void });

export function Expander({ title, children, leading, ...state }: ExpanderProps) {
  return <Collapsible.Root className="arc-expander" {...state}>
    <Collapsible.Trigger className="arc-expander-trigger">
      {leading}<span>{title}</span><svg className="arc-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </Collapsible.Trigger>
    <Collapsible.Content className="arc-expander-body"><div>{children}</div></Collapsible.Content>
  </Collapsible.Root>;
}
