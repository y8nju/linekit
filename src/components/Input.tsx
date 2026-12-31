'use client';

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputVariant = 'default' | 'underline' | 'dashed';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: InputSize;
  variant?: InputVariant;
  /** Applies tabular-nums typography for numeric and tabular values. */
  numeric?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    error,
    size = 'md',
    variant = 'default',
    numeric = false,
    leftSlot,
    rightSlot,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
    undefined;
  const isInvalid =
    Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const inputNode = (
    <div className="lk-input-wrap">
      {leftSlot && (
        <span
          className="lk-input-slot lk-input-slot--left"
          aria-hidden="true"
        >
          {leftSlot}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        className={cn(
          'lk-input',
          `lk-input--${size}`,
          variant !== 'default' && `lk-input--${variant}`,
          numeric && 'lk-input--numeric',
          isInvalid && 'lk-input--invalid',
          Boolean(leftSlot) && 'lk-input--has-left',
          Boolean(rightSlot) && 'lk-input--has-right',
          className
        )}
        {...rest}
      />
      {rightSlot && (
        <span
          className="lk-input-slot lk-input-slot--right"
          aria-hidden="true"
        >
          {rightSlot}
        </span>
      )}
    </div>
  );

  if (!label && !helperText && !error) {
    return containerClassName ? (
      <div className={cn('lk-field', containerClassName)}>{inputNode}</div>
    ) : (
      inputNode
    );
  }

  return (
    <div className={cn('lk-field', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="lk-field-label">
          {label}
        </label>
      )}
      {inputNode}
      {error && (
        <p id={errorId} role="alert" className="lk-field-error">
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="lk-field-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
