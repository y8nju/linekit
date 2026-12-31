import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type PaginationSize = 'sm' | 'md';

/**
 * Accessible name for a numbered page button. Either a formatter receiving
 * the page number, or a template string containing `{page}`.
 */
export type PaginationPageLabel = string | ((page: number) => string);

export interface PaginationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Current page, 1-based. Clamped into range for display. */
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Pages shown on each side of the current page. Default: 1. */
  siblingCount?: number;
  /** Pages pinned at each end. Default: 1. */
  boundaryCount?: number;
  size?: PaginationSize;
  disabled?: boolean;
  showPrevNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  /**
   * Accessible name for numbered page buttons. Pass a formatter such as
   * `(page) => 'Page ' + page` or a template such as `'Page {page}'`.
   * Default: `(page) => page + ' 페이지'`.
   */
  pageLabel?: PaginationPageLabel;
  /** Accessible name of the nav landmark. Default: '페이지 탐색'. */
  ariaLabel?: string;
}

type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function buildItems(
  page: number,
  totalPages: number,
  siblingCount: number,
  boundaryCount: number
): PageItem[] {
  const totalSlots = boundaryCount * 2 + siblingCount * 2 + 3;
  if (totalPages <= totalSlots) return range(1, totalPages);

  const startPages = range(1, boundaryCount);
  const endPages = range(totalPages - boundaryCount + 1, totalPages);
  const siblingsStart = Math.max(
    Math.min(page - siblingCount, totalPages - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    (endPages[0] ?? totalPages + 1) - 2
  );

  return [
    ...startPages,
    ...(siblingsStart > boundaryCount + 2
      ? (['ellipsis-start'] as const)
      : boundaryCount + 1 < totalPages - boundaryCount
        ? [boundaryCount + 1]
        : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < totalPages - boundaryCount - 1
      ? (['ellipsis-end'] as const)
      : totalPages - boundaryCount > boundaryCount
        ? [totalPages - boundaryCount]
        : []),
    ...endPages,
  ];
}

function Chevron({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d={direction === 'prev' ? 'M10 3L5 8l5 5' : 'M6 3l5 5-5 5'} />
    </svg>
  );
}

/**
 * Page navigation. The current page is marked with a double line and
 * heavier weight (never a filled block), per the two-color rule.
 */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  function Pagination(
    {
      page,
      totalPages,
      onPageChange,
      siblingCount = 1,
      boundaryCount = 1,
      size = 'md',
      disabled = false,
      showPrevNext = true,
      prevLabel = '이전 페이지',
      nextLabel = '다음 페이지',
      pageLabel = (pageNumber: number) => `${pageNumber} 페이지`,
      ariaLabel = '페이지 탐색',
      className,
      ...rest
    },
    ref
  ) {
    if (totalPages < 1) return null;
    const current = Math.min(Math.max(page, 1), totalPages);
    const items = buildItems(current, totalPages, siblingCount, boundaryCount);

    const go = (next: number) => {
      const target = Math.min(Math.max(next, 1), totalPages);
      if (!disabled && target !== current) onPageChange(target);
    };

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn('lk-pagination', `lk-pagination--${size}`, className)}
        {...rest}
      >
        {showPrevNext && (
          <button
            type="button"
            className="lk-pagination-item lk-pagination-item--nav"
            aria-label={prevLabel}
            disabled={disabled || current <= 1}
            onClick={() => go(current - 1)}
          >
            <Chevron direction="prev" />
          </button>
        )}
        {items.map((item) =>
          typeof item !== 'number' ? (
            <span key={item} className="lk-pagination-ellipsis" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={cn(
                'lk-pagination-item',
                item === current && 'lk-pagination-item--current'
              )}
              aria-label={
                typeof pageLabel === 'function'
                  ? pageLabel(item)
                  : pageLabel.replaceAll('{page}', String(item))
              }
              aria-current={item === current ? 'page' : undefined}
              disabled={disabled}
              onClick={() => go(item)}
            >
              {item}
            </button>
          )
        )}
        {showPrevNext && (
          <button
            type="button"
            className="lk-pagination-item lk-pagination-item--nav"
            aria-label={nextLabel}
            disabled={disabled || current >= totalPages}
            onClick={() => go(current + 1)}
          >
            <Chevron direction="next" />
          </button>
        )}
      </nav>
    );
  }
);
