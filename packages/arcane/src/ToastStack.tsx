import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Toast } from 'radix-ui';

export type ToastNotice = { id: string; title: string; description?: ReactNode; dismissible?: boolean; duration?: number | null; urgent?: boolean };
export type ToastStackProps = {
  notices: readonly ToastNotice[];
  onDismiss: (id: string) => void;
  placement?: 'top' | 'bottom';
  anchor?: 'viewport' | 'container';
  duration?: number;
};

export function ToastStack({ notices, onDismiss, placement = 'bottom', anchor = 'viewport', duration = 5000 }: ToastStackProps) {
  return <Toast.Provider duration={duration} swipeDirection="right" label="Notification">
    {notices.map(notice => <Notice key={notice.id} notice={notice} onDismiss={onDismiss} />)}
    <Toast.Viewport className="arc-toast-stack" data-placement={placement} data-anchor={anchor} />
  </Toast.Provider>;
}

function Notice({ notice, onDismiss }: { notice: ToastNotice; onDismiss: ToastStackProps['onDismiss'] }) {
  const [open, setOpen] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => { clearTimeout(timer.current); }, []);
  function dismiss() {
    clearTimeout(timer.current);
    timer.current = undefined;
    onDismiss(notice.id);
  }
  return <Toast.Root open={open} duration={notice.duration === null ? Infinity : notice.duration} type={notice.urgent ? 'foreground' : 'background'}
      className="arc-toast" onOpenChange={next => {
        if (next || timer.current) return;
        setOpen(false);
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) dismiss();
        else timer.current = setTimeout(dismiss, 240);
      }} onAnimationEnd={event => { if (!open && event.target === event.currentTarget && timer.current) dismiss(); }}
      onEscapeKeyDown={event => { if (notice.dismissible === false) event.preventDefault(); }}
      onSwipeEnd={event => { if (notice.dismissible === false) event.preventDefault(); }}>
      <div className="arc-toast-copy"><Toast.Title>{notice.title}</Toast.Title>
        {notice.description && <Toast.Description>{notice.description}</Toast.Description>}</div>
      {notice.dismissible !== false && <Toast.Close className="arc-action arc-toast-close" aria-label={`Dismiss ${notice.title}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </Toast.Close>}
    </Toast.Root>;
}
