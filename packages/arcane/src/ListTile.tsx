import type { ReactNode } from 'react';

type TileMode = { mode?: 'plain' } | { mode: 'action'; onPress: () => void } |
  { mode: 'switch'; value: boolean; onChange: (value: boolean) => void } |
  { mode: 'checkbox'; value: boolean | 'mixed'; onChange: (value: boolean) => void };
export type ListTileProps = TileMode & { title: string; description?: string; leading?: ReactNode; trailing?: ReactNode; disabled?: boolean; appearance?: 'plain' | 'glass'; controlPosition?: 'leading' | 'trailing' };

export function ListTile(props: ListTileProps) {
  const { title, description, leading, trailing, disabled, appearance = 'plain', controlPosition = 'trailing' } = props;
  const styles = { className: 'arc-tile', 'data-appearance': appearance };
  const body = <>{leading && <span aria-hidden="true">{leading}</span>}<span className="arc-tile-copy">{title}{description && <small>{description}</small>}</span>{trailing}</>;
  if (props.mode === 'action') return <button {...styles} type="button" disabled={disabled} onClick={props.onPress}>{body}</button>;
  if (props.mode === 'switch' || props.mode === 'checkbox') {
    const control = <input type="checkbox" className="arc-field-toggle" role={props.mode === 'switch' ? 'switch' : undefined}
      checked={props.value === true} disabled={disabled} onChange={event => props.onChange(event.target.checked)} ref={node => {
        if (node) node.indeterminate = props.value === 'mixed';
      }} />;
    return <label {...styles}>{controlPosition === 'leading' && control}{body}{controlPosition === 'trailing' && control}</label>;
  }
  return <div {...styles}>{body}</div>;
}
