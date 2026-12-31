'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type SpinnerVariant = 'default' | 'dashed' | 'double';
export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'aria-label' | 'role'> {
  /** Named size, or a pixel number for width/height. Default: 'md'. */
  size?: SpinnerSize | number;
  /**
   * Accessible name announced via role="status". Default: '로딩 중'.
   * Pass null for a purely decorative spinner (aria-hidden, no role) —
   * e.g. inside a button that already announces its busy state.
   */
  label?: string | null;
  /** Also render the label as visible text next to the square. */
  showLabel?: boolean;
  /** Line style of the rotating square. Default: 'default'. */
  variant?: SpinnerVariant;
}

/**
 * A rotating square outline (radius 0), reusing the .lk-spinner line
 * treatment from Button's loading state. One side is transparent so the
 * rotation reads as a drawn line chasing itself.
 */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  function Spinner(
    {
      size = 'md',
      label = '로딩 중',
      showLabel = false,
      variant = 'default',
      className,
      style,
      ...rest
    },
    ref
  ) {
    const isDecorative = label === null;
    const isNumericSize = typeof size === 'number';

    return (
      <span
        ref={ref}
        role={isDecorative ? undefined : 'status'}
        aria-label={isDecorative ? undefined : label}
        aria-hidden={isDecorative || undefined}
        className={cn(
          'lk-spinner-wrap',
          !isNumericSize && `lk-spinner-wrap--${size}`,
          className
        )}
        style={style}
        {...rest}
      >
        <span
          aria-hidden="true"
          className={cn(
            'lk-spinner',
            `lk-spinner--${variant}`,
            !isNumericSize && `lk-spinner--${size}`
          )}
          style={
            isNumericSize ? { width: size, height: size } : undefined
          }
        />
        {showLabel && !isDecorative && (
          <span aria-hidden="true" className="lk-spinner-label">
            {label}
          </span>
        )}
      </span>
    );
  }
);
