'use client';

import {
  forwardRef,
  useId,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn.js';

export type SelectSize = 'sm' | 'md' | 'lg';
export type SelectVariant = 'default' | 'underline' | 'dashed';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  label: string;
  options: readonly SelectOption[];
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  size?: SelectSize;
  variant?: SelectVariant;
  options?: readonly (SelectOption | SelectOptionGroup)[];
  containerClassName?: string;
}

function isOptionGroup(
  item: SelectOption | SelectOptionGroup
): item is SelectOptionGroup {
  return 'options' in item;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      label,
      helperText,
      error,
      placeholder,
      size = 'md',
      variant = 'default',
      options,
      className,
      containerClassName,
      children,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const selectId = id ?? autoId;
    const helperId = helperText ? `${selectId}-helper` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
      undefined;
    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

    const selectNode = (
      <div className="lk-select-wrap">
        <select
          ref={ref}
          id={selectId}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            'lk-select',
            `lk-select--${size}`,
            variant !== 'default' && `lk-select--${variant}`,
            isInvalid && 'lk-select--invalid',
            className
          )}
          {...rest}
        >
          {placeholder !== undefined && (
            <option value="">{placeholder}</option>
          )}
          {options
            ? options.map((entry) =>
                isOptionGroup(entry) ? (
                  <optgroup key={entry.label} label={entry.label}>
                    {entry.options.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ) : (
                  <option
                    key={entry.value}
                    value={entry.value}
                    disabled={entry.disabled}
                  >
                    {entry.label}
                  </option>
                )
              )
            : children}
        </select>
        <span className="lk-select-chevron" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </span>
      </div>
    );

    if (!label && !helperText && !error) {
      return containerClassName ? (
        <div className={cn('lk-field', containerClassName)}>{selectNode}</div>
      ) : (
        selectNode
      );
    }

    return (
      <div className={cn('lk-field', containerClassName)}>
        {label && (
          <label htmlFor={selectId} className="lk-field-label">
            {label}
          </label>
        )}
        {selectNode}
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
  }
);
