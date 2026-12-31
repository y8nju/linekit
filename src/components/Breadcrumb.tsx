'use client';

import {
  forwardRef,
  Fragment,
  type HTMLAttributes,
  type Key,
  type MouseEventHandler,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export interface BreadcrumbItem {
  label: ReactNode;
  /** Renders an anchor. Omit for the current page or a plain label. */
  href?: string;
  /**
   * Click handler. With `href` it is attached to the anchor; without
   * `href` the item renders as a button (for SPA routing).
   */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Marks this item as the current page (`aria-current="page"`, rendered
   * as plain text). Defaults to the last item when none is marked.
   */
  current?: boolean;
  key?: Key;
}

export interface BreadcrumbProps
  extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  items: BreadcrumbItem[];
  /** Decorative separator between items. Default: '/'. */
  separator?: ReactNode;
  /** Accessible name of the nav landmark. Default: 'breadcrumb'. */
  ariaLabel?: string;
}

/**
 * Location trail. Ancestors are links (or buttons with only onClick);
 * the current page is plain text marked with aria-current="page" and a
 * line treatment, never a fill.
 */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  function Breadcrumb(
    { items, separator = '/', ariaLabel = 'breadcrumb', className, ...rest },
    ref
  ) {
    if (items.length === 0) return null;

    const markedIndex = items.findIndex((item) => item.current);
    const currentIndex = markedIndex >= 0 ? markedIndex : items.length - 1;

    return (
      <nav
        ref={ref}
        aria-label={ariaLabel}
        className={cn('lk-breadcrumb', className)}
        {...rest}
      >
        <ol className="lk-breadcrumb-list">
          {items.map((item, index) => {
            const isCurrent = index === currentIndex;
            return (
              <Fragment key={item.key ?? index}>
                <li className="lk-breadcrumb-item">
                  {isCurrent ? (
                    <span
                      aria-current="page"
                      className="lk-breadcrumb-current"
                    >
                      {item.label}
                    </span>
                  ) : item.href !== undefined ? (
                    <a
                      href={item.href}
                      onClick={item.onClick}
                      className="lk-breadcrumb-link"
                    >
                      {item.label}
                    </a>
                  ) : item.onClick ? (
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="lk-breadcrumb-link"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <span className="lk-breadcrumb-link">{item.label}</span>
                  )}
                </li>
                {index < items.length - 1 && (
                  <li aria-hidden="true" className="lk-breadcrumb-separator">
                    {separator}
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>
      </nav>
    );
  }
);
