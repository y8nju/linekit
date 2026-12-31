import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'dashed'
  | 'double'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      type = 'button',
      disabled,
      className,
      children,
      ...rest
    },
    ref
  ) {
    const isDisabled = Boolean(disabled || loading);

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          'lk-btn',
          `lk-btn--${variant}`,
          `lk-btn--${size}`,
          fullWidth && 'lk-btn--full',
          className
        )}
        {...rest}
      >
        {loading && <span className="lk-spinner" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
