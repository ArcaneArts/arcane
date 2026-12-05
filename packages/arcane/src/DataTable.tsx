import { useId, useState, type CSSProperties, type ReactNode } from 'react';

import { pageRange } from './pageRange';

export type DataColumn<Row> = {
  id: string;
  heading: string;
  cell: (row: Row) => ReactNode;
  compare?: (left: Row, right: Row) => number;
  width?: number;
  numeric?: boolean;
};

export type DataTableProps<Row> = {
  label: string;
  columns: readonly DataColumn<Row>[];
  rows: readonly Row[];
  rowId: (row: Row) => string;
  pagination?: { page: number; pageSize: number };
  striped?: boolean;
  compact?: boolean;
  stickyHeader?: boolean;
  pinnedColumns?: number;
  maxHeight?: number;
  empty?: ReactNode;
  footer?: (column: DataColumn<Row>) => ReactNode;
  selection?: { ids: ReadonlySet<string>; onChange: (ids: Set<string>) => void; rowLabel: (row: Row) => string };
};

type Sort = { id: string; direction: 'ascending' | 'descending' };
const selectionWidth = 46;

export function DataTable<Row>({ label, columns, rows, rowId, striped = false, compact = false,
  stickyHeader = false, pinnedColumns = 0, maxHeight, empty = 'No rows.', footer, selection, pagination }: DataTableProps<Row>) {
  const id = useId();
  const [sort, setSort] = useState<Sort | null>(null);
  const compare = columns.find(column => column.id === sort?.id)?.compare;
  const sorted = !compare ? rows : [...rows].sort((left, right) => (sort?.direction === 'descending' ? -1 : 1) * compare(left, right));
  const range = pagination && pageRange(rows.length, pagination.page, pagination.pageSize);
  const visible = range ? sorted.slice(range.start, range.end) : sorted;
  const allSelected = rows.length > 0 && rows.every(row => selection?.ids.has(rowId(row)));
  const anySelected = rows.some(row => selection?.ids.has(rowId(row)));
  const widths = columns.map(column => column.width ?? 160);
  const tableWidth = widths.reduce((total, width) => total + width, selection ? selectionWidth : 0);

  function pin(index: number): CSSProperties | undefined {
    if (index >= pinnedColumns) return undefined;
    const inset = widths.slice(0, index).reduce((total, width) => total + width, selection ? selectionWidth : 0);
    return { '--arc-table-inset': `${inset}px` } as CSSProperties;
  }

  function select(ids: readonly string[], checked: boolean) {
    if (!selection) return;
    const next = new Set(selection.ids);
    for (const key of ids) if (checked) next.add(key); else next.delete(key);
    selection.onChange(next);
  }

  return <div className="arc-table-scroll" role="region" aria-labelledby={id} tabIndex={0} style={{ maxHeight }}>
    <table className="arc-table" data-striped={striped} data-compact={compact} data-sticky={stickyHeader} style={{ width: tableWidth }}>
      <caption id={id}>{label}</caption>
      <colgroup>{selection && <col style={{ width: selectionWidth }} />}{columns.map((column, index) =>
        <col key={column.id} style={{ width: widths[index] }} />)}</colgroup>
      <thead><tr>
        {selection && <th scope="col" data-pinned="true"><input type="checkbox" aria-label="Select all rows" checked={allSelected}
          disabled={rows.length === 0} ref={element => { if (element) element.indeterminate = anySelected && !allSelected; }}
          onChange={event => select(rows.map(rowId), event.currentTarget.checked)} /></th>}
        {columns.map((column, index) => {
          const direction = column.compare && sort?.id === column.id ? sort.direction : undefined;
          return <th key={column.id} scope="col" aria-sort={direction} data-pinned={index < pinnedColumns} data-numeric={column.numeric} style={pin(index)}>
            {column.compare ? <button type="button" className="arc-table-sort" onClick={() => setSort({ id: column.id,
              direction: direction === 'ascending' ? 'descending' : 'ascending' })}>{column.heading}
              <span aria-hidden="true">{direction === 'ascending' ? '↑' : direction === 'descending' ? '↓' : '↕'}</span>
            </button> : column.heading}
          </th>;
        })}
      </tr></thead>
      <tbody>{visible.length === 0 ? <tr><td colSpan={columns.length + (selection ? 1 : 0)}>{empty}</td></tr> : visible.map(row => {
        const key = rowId(row);
        const checked = selection?.ids.has(key) ?? false;
        return <tr key={key} data-selected={checked}>
          {selection && <td data-pinned="true"><input type="checkbox" aria-label={`Select ${selection.rowLabel(row)}`} checked={checked}
            onChange={event => select([key], event.currentTarget.checked)} /></td>}
          {columns.map((column, index) => <td key={column.id} data-numeric={column.numeric} data-pinned={index < pinnedColumns}
            style={pin(index)}>{column.cell(row)}</td>)}
        </tr>;
      })}</tbody>
      {footer && <tfoot><tr>{selection && <td data-pinned="true" />}{columns.map((column, index) =>
        <td key={column.id} data-numeric={column.numeric} data-pinned={index < pinnedColumns} style={pin(index)}>{footer(column)}</td>)}</tr></tfoot>}
    </table>
  </div>;
}
