/** Pages are one-based. Offsets are zero-based and end is exclusive. */
export function pageRange(total: number, requested: number, size: number) {
  const pages = Math.ceil(total / size);
  const page = Math.max(1, Math.min(requested, pages));
  const start = (page - 1) * size;
  return { pages, page, start, end: Math.min(total, start + size) };
}
