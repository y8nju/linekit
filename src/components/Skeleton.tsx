import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type SkeletonVariant = 'default' | 'text' | 'rule';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  /** Renders a vertical stack of dashed line placeholders (last line 72% width). */
  lines?: number;
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton(
    { variant = 'default', width, height, lines, style, className, ...rest },
    ref
  ) {
    if (lines && lines > 1) {
      const lineVariant = variant === 'rule' ? 'rule' : 'text';
      return (
        <div
          ref={ref}
          aria-busy="true"
          aria-hidden="true"
          className={cn('lk-skeleton-stack', className)}
          style={{ width, ...style }}
          {...rest}
        >
          {Array.from({ length: lines }, (_, index) => (
            <span
              key={index}
              className={cn('lk-skeleton', `lk-skeleton--${lineVariant}`)}
              style={{
                width: index === lines - 1 ? '72%' : '100%',
                height,
              }}
            />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-busy="true"
        aria-hidden="true"
        className={cn('lk-skeleton', `lk-skeleton--${variant}`, className)}
        style={{ width, height, ...style }}
        {...rest}
      />
    );
  }
);
