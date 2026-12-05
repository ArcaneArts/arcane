import { Button } from './Button';
import { pageRange } from './pageRange';

export type PaginationProps = {
  total: number; page: number; pageSize: number; pageSizes: readonly number[];
  onPageChange: (page: number) => void; onPageSizeChange: (size: number) => void;
  label?: string;
};

export function Pagination({ total, page: requested, pageSize, pageSizes, onPageChange, onPageSizeChange, label = 'Pagination' }: PaginationProps) {
  const { page, pages, start, end } = pageRange(total, requested, pageSize);
  return <nav className="arc-pagination" aria-label={label}>
    <span role="status">{total ? (start + 1) + '–' + end + ' of ' + total : '0 results'}{pages > 0 && ' · Page ' + page + ' of ' + pages}</span>
    <Button label="Previous" disabled={page === 1} onClick={() => onPageChange(page - 1)} />
    <Button label="Next" disabled={page >= pages} onClick={() => onPageChange(page + 1)} />
    <label>Rows per page <select className="arc-control" value={pageSize} onChange={event => onPageSizeChange(Number(event.target.value))}>
      {pageSizes.map(size => <option key={size} value={size}>{size}</option>)}
    </select></label>
  </nav>;
}
