import { useCallback, useRef, useState, type PointerEvent, type ReactElement, type ReactNode, type RefObject } from 'react';
import { Dialog } from 'radix-ui';
import { Button } from './Button';
import { EdgeBlur } from './EdgeBlur';

export type AdaptiveDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  trigger?: ReactElement;
  placement?: 'adaptive' | 'center' | 'bottom';
  dismissal?: 'outside' | 'explicit';
  initialFocus?: 'title' | 'first-control' | RefObject<HTMLElement | null>;
  /** Where focus goes on close when the control that opened the dialog is gone, for example a deleted row. */
  returnFocus?: RefObject<HTMLElement | null>;
  children: ReactNode;
  footer?: ReactNode;
};

export function AdaptiveDialog({ open, onOpenChange, title, description, trigger, placement = 'adaptive',
  dismissal = 'outside', initialFocus = 'title', returnFocus, children, footer }: AdaptiveDialogProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });

  // Each bar blurs only while content runs beneath it, so a short dialog stays flat and sharp.
  const measure = useCallback(() => {
    const element = panel.current;
    if (!element) return;
    const top = element.scrollTop > 0;
    const bottom = element.scrollTop + element.clientHeight < element.scrollHeight - 1;
    setEdges(current => current.top === top && current.bottom === bottom ? current : { top, bottom });
  }, []);
  const observe = useCallback((node: HTMLDivElement | null) => {
    panel.current = node;
    if (!node) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    for (const child of Array.from(node.children)) observer.observe(child);
    return () => observer.disconnect();
  }, [measure]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (dismissal !== 'outside' || !event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function distance(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return 0;
    const vertical = event.clientY - start.y;
    return vertical > Math.abs(event.clientX - start.x) ? vertical : 0;
  }

  function resetDrag() {
    drag.current = null;
    panel.current?.style.removeProperty('--arc-dialog-offset');
  }

  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
    <Dialog.Portal>
      <div className="arc-dialog-layer" data-placement={placement}>
        <Dialog.Overlay className="arc-dialog-overlay" onPointerDown={event => { if (dismissal === 'explicit') event.preventDefault(); }}
          onClick={dismissal === 'outside' ? () => onOpenChange(false) : undefined} />
        <Dialog.Content className="arc-dialog-panel" ref={observe} data-dismissal={dismissal} onScroll={measure}
          data-content-above={edges.top || undefined} data-content-below={edges.bottom || undefined}
          onOpenAutoFocus={event => {
            opener.current = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
            if (initialFocus === 'first-control') return;
            event.preventDefault();
            const destination = initialFocus === 'title' ? heading.current : initialFocus.current ?? heading.current;
            destination?.focus({ preventScroll: true });
          }} onCloseAutoFocus={event => {
            // Radix returns focus to a trigger. Without one, go back to the opener, or to returnFocus once the opener is gone.
            const fallback = returnFocus?.current?.isConnected ? returnFocus.current : null;
            const destination = opener.current?.isConnected ? (trigger ? null : opener.current) : fallback;
            if (destination) {
              event.preventDefault(); destination.focus({ preventScroll: true });
            }
          }} onInteractOutside={event => event.preventDefault()} onEscapeKeyDown={event => event.preventDefault()}
          onKeyDown={event => {
            if (event.key !== 'Escape' || !(event.target instanceof Element) ||
              event.target.closest('[role="menu"], [role="dialog"], [role="alertdialog"], [data-arc-escape-local]') !== panel.current) return;
            event.preventDefault();
            event.stopPropagation();
            if (dismissal === 'outside') onOpenChange(false);
          }}>
          <header className="arc-dialog-header">
            <EdgeBlur edge="top" tint={92} />
            {dismissal === 'outside' && <div className="arc-dialog-handle" aria-hidden="true" onPointerDown={startDrag}
              onPointerMove={event => {
                if (drag.current?.id === event.pointerId) panel.current?.style.setProperty('--arc-dialog-offset', `${distance(event)}px`);
              }} onPointerUp={event => {
                const dismiss = distance(event) > 80;
                resetDrag();
                if (dismiss) onOpenChange(false);
              }} onLostPointerCapture={resetDrag} />}
            <div className="arc-dialog-heading"><Dialog.Title ref={heading} tabIndex={-1}>{title}</Dialog.Title>
              <Dialog.Close className="arc-action arc-dialog-close" aria-label="Close dialog">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </Dialog.Close></div>
            <Dialog.Description>{description}</Dialog.Description>
          </header>
          <div className="arc-dialog-body">{children}</div>
          {footer && <footer className="arc-dialog-footer"><EdgeBlur edge="bottom" tint={92} />{footer}</footer>}
        </Dialog.Content>
      </div>
    </Dialog.Portal>
  </Dialog.Root>;
}

type DialogActionProps = Pick<AdaptiveDialogProps, 'open' | 'onOpenChange' | 'title' | 'description' | 'trigger' | 'placement' | 'returnFocus'> & {
  cancelLabel?: string;
  confirmLabel?: string;
};

export type ConfirmDialogProps = DialogActionProps & {
  onConfirm: () => void;
  destructive?: boolean;
  verification?: { text: string; ignoreCase?: boolean };
};

export function ConfirmDialog({ onConfirm, destructive = false, verification, cancelLabel = 'Cancel',
  confirmLabel = 'Confirm', ...dialog }: ConfirmDialogProps) {
  return <AdaptiveDialog {...dialog} dismissal={verification ? 'explicit' : 'outside'}>
    <ConfirmForm key={verification?.text} {...{ verification, destructive, confirmLabel, cancelLabel }}
      onCancel={() => dialog.onOpenChange(false)} onConfirm={() => { dialog.onOpenChange(false); onConfirm(); }} />
  </AdaptiveDialog>;
}

function ConfirmForm({ verification, destructive, confirmLabel, cancelLabel, onCancel, onConfirm }: {
  verification: ConfirmDialogProps['verification']; destructive: boolean; confirmLabel: string; cancelLabel: string;
  onCancel: () => void; onConfirm: () => void;
}) {
  const normalize = (text: string) => verification?.ignoreCase ? text.toLowerCase() : text;
  return <form onSubmit={event => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('verification');
    if (!verification || typeof value === 'string' && normalize(value) === normalize(verification.text)) onConfirm();
    else {
      const field = event.currentTarget.elements.namedItem('verification');
      if (field instanceof HTMLInputElement) {
        field.setCustomValidity('Enter the verification text exactly as shown.');
        field.reportValidity();
      }
    }
  }}>
    {verification && <label className="arc-dialog-field">Type <code>{verification.text}</code> to confirm
      <input className="arc-control" name="verification" required autoComplete="off" onInput={event => event.currentTarget.setCustomValidity('')} />
    </label>}
    <div className="arc-dialog-actions"><Button label={cancelLabel} onClick={onCancel} />
      <Button type="submit" label={confirmLabel} variant="solid" className={destructive ? 'arc-dialog-danger' : undefined} /></div>
  </form>;
}

export type PromptDialogProps = DialogActionProps & {
  fieldLabel: string;
  kind?: 'text' | 'textarea' | 'email' | 'password';
  initialValue?: string;
  placeholder?: string;
  maxLength?: number;
  onConfirm: (value: string) => void;
};

export function PromptDialog({ fieldLabel, kind = 'text', initialValue = '', placeholder, maxLength, onConfirm,
  cancelLabel = 'Cancel', confirmLabel = 'Save', ...dialog }: PromptDialogProps) {
  const field = { name: 'value', className: 'arc-control', defaultValue: initialValue, placeholder, maxLength, required: true,
    onInput: (event: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => event.currentTarget.setCustomValidity('') };
  return <AdaptiveDialog {...dialog} dismissal="explicit">
    <form onSubmit={event => {
      event.preventDefault();
      const input = event.currentTarget.elements.namedItem('value');
      if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
      const value = kind === 'password' ? input.value : input.value.trim();
      if (!value) { input.setCustomValidity('Enter a value.'); input.reportValidity(); return; }
      dialog.onOpenChange(false);
      onConfirm(value);
    }}>
      <label className="arc-dialog-field">{fieldLabel}
        {kind === 'textarea' ? <textarea {...field} rows={3} /> : <input {...field} type={kind} autoComplete={kind === 'password' ? 'new-password' : undefined} />}
      </label>
      <div className="arc-dialog-actions"><Button label={cancelLabel} onClick={() => dialog.onOpenChange(false)} />
        <Button type="submit" label={confirmLabel} variant="solid" /></div>
    </form>
  </AdaptiveDialog>;
}
