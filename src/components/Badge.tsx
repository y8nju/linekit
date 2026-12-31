import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type BadgeVariant = 'default' | 'strong' | 'dashed' | 'soft' | 'double';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Applies tabular-nums styling (.lk-num) for numeric tags. */
  numeric?: boolean;
  strikethrough?: boolean;
  /** Renders a sharp hollow square line marker before the label. */
  marker?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant = 'default',
    size = 'md',
    numeric = false,
    strikethrough = false,
    marker = false,
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn(
        'lk-badge',
        `lk-badge--${variant}`,
        `lk-badge--${size}`,
        numeric && 'lk-num',
        strikethrough && 'lk-badge--strike',
        className
      )}
      {...rest}
    >
      {marker && <span className="lk-badge-marker" aria-hidden="true" />}
      {children}
    </span>
  );
});
