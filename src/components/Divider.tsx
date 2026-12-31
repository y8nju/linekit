import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'default' | 'dashed' | 'dotted' | 'double' | 'soft';
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  spacing?: DividerSpacing;
  /** Optional inline label for horizontal dividers (e.g. "SECTION 01"). */
  label?: ReactNode;
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  function Divider(
    {
      orientation = 'horizontal',
      variant = 'default',
      spacing = 'md',
      label,
      className,
      ...rest
    },
    ref
  ) {
    if (orientation === 'horizontal' && label !== undefined) {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="horizontal"
          className={cn(
            'lk-divider-labeled',
            `lk-divider--${variant}`,
            `lk-divider--space-${spacing}`,
            className
          )}
          {...rest}
        >
          <span className="lk-divider-label">{label}</span>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          'lk-divider',
          `lk-divider--${orientation}`,
          `lk-divider--${variant}`,
          `lk-divider--space-${spacing}`,
          className
        )}
        {...rest}
      />
    );
  }
);
