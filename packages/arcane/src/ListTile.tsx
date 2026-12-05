import type { MouseEvent, ReactNode } from 'react';

type TileMode = { mode?: 'plain' } |
  { mode: 'action'; onPress: () => void; popup?: 'dialog' | 'menu' } |
  { mode: 'link'; href: string; onPress?: (event: MouseEvent<HTMLAnchorElement>) => void } |
  { mode: 'switch'; value: boolean; onChange: (value: boolean) => void } |
  { mode: 'checkbox'; value: boolean | 'mixed'; onChange: (value: boolean) => void };
export type ListTileProps = TileMode & {
  title: string;
  description?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  /** Independent controls beside the row, such as a star toggle or a More menu. They never trigger the row. */
  actions?: ReactNode;
  /** Marks the open or selected item with a tint and `aria-current`. */
  current?: boolean;
  /** Gives the title more weight, for example an unread message. */
  emphasized?: boolean;
  disabled?: boolean;
  appearance?: 'plain' | 'glass';
  controlPosition?: 'leading' | 'trailing';
};

export function ListTile(props: ListTileProps) {
  const { title, description, leading, trailing, actions, current = false, emphasized = false, disabled, appearance = 'plain', controlPosition = 'trailing' } = props;
  const state = { 'data-appearance': appearance, 'data-current': current || undefined, 'data-emphasized': emphasized || undefined };
  const styles = actions ? { className: 'arc-tile-main' } : { className: 'arc-tile', ...state };
  const body = <>{leading && <span className="arc-tile-leading" aria-hidden="true">{leading}</span>}
    <span className="arc-tile-copy"><span className="arc-tile-title">{title}</span>{description && <small>{description}</small>}</span>{trailing}</>;
  let main: ReactNode;
  if (props.mode === 'action') main = <button {...styles} type="button" disabled={disabled} onClick={props.onPress}
    aria-current={current || undefined} aria-haspopup={props.popup}>{body}</button>;
  else if (props.mode === 'link') main = <a {...styles} href={disabled ? undefined : props.href} aria-disabled={disabled || undefined}
    aria-current={current ? 'page' : undefined} onClick={props.onPress}>{body}</a>;
  else if (props.mode === 'switch' || props.mode === 'checkbox') {
    const control = <input type="checkbox" className="arc-field-toggle" role={props.mode === 'switch' ? 'switch' : undefined}
      checked={props.value === true} disabled={disabled} onChange={event => props.onChange(event.target.checked)} ref={node => {
        if (node) node.indeterminate = props.value === 'mixed';
      }} />;
    main = <label {...styles}>{controlPosition === 'leading' && control}{body}{controlPosition === 'trailing' && control}</label>;
  } else main = <div {...styles}>{body}</div>;
  if (!actions) return main;
  return <div className="arc-tile arc-tile-row" {...state}>{main}<div className="arc-tile-actions">{actions}</div></div>;
}
