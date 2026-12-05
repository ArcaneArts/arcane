import type { ReactNode, Ref } from 'react';
import { EdgeBlur } from './EdgeBlur';

export type ScreenLayoutProps = {
  label: string;
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  sidebar?: ReactNode;
  background?: ReactNode;
  foreground?: ReactNode;
  mode?: 'scroll' | 'fill';
  tint?: number;
  paneRef?: Ref<HTMLElement>;
};

function observeContent(body: HTMLDivElement | null) {
  const pane = body?.parentElement;
  if (!pane || !body) return;
  const measure = () => {
    pane.toggleAttribute('data-content-above', pane.scrollTop > 0);
    pane.toggleAttribute('data-content-below', pane.scrollHeight - pane.clientHeight - pane.scrollTop > 1);
  };
  const observer = new ResizeObserver(measure);
  observer.observe(pane);
  for (const child of pane.children) observer.observe(child);
  pane.addEventListener('scroll', measure, { passive: true });
  measure();
  return () => {
    observer.disconnect();
    pane.removeEventListener('scroll', measure);
  };
}

export function ScreenLayout({ label, children, header, footer, sidebar, background, foreground,
  mode = 'scroll', tint = 68, paneRef }: ScreenLayoutProps) {
  return <div className="arc-screen" data-mode={mode}>
    {background != null && <div className="arc-screen-background" aria-hidden="true">{background}</div>}
    {sidebar != null && <div className="arc-screen-sidebar">{sidebar}</div>}
    <section ref={paneRef} className="arc-screen-pane" aria-label={label} tabIndex={mode === 'scroll' ? 0 : undefined}
      data-header={header != null} data-footer={footer != null}>
      {header != null && <div className="arc-screen-bar" data-edge="top"><EdgeBlur edge="top" tint={tint} />{header}</div>}
      <div className="arc-screen-body" ref={mode === 'scroll' ? observeContent : undefined}>{children}</div>
      {footer != null && <div className="arc-screen-bar" data-edge="bottom"><EdgeBlur edge="bottom" tint={tint} />{footer}</div>}
    </section>
    {foreground != null && <div className="arc-screen-foreground">{foreground}</div>}
  </div>;
}
