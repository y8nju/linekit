'use client';

import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type SegmentedSize = 'sm' | 'md' | 'lg';
/**
 * 'joined': one shared frame, segments split by hairlines, the selected
 * segment is marked with a double-line inner frame.
 * 'inset': an outer track frame with the selected segment drawn as an
 * inset chip frame inside it.
 */
export type SegmentedVariant = 'joined' | 'inset';

export interface SegmentedOption {
  label: ReactNode;
  value: string;
  disabled?: boolean;
  /** Decorative icon rendered before the label. */
  icon?: ReactNode;
  /** Accessible name when `label` is not plain text. */
  ariaLabel?: string;
}

export interface SegmentedProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Options; a plain string is shorthand for `{ label: s, value: s }`. */
  options: Array<SegmentedOption | string>;
  /** Controlled value. Omit for uncontrolled behavior. */
  value?: string;
  /** Initial value when uncontrolled. Default: first enabled option. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: SegmentedVariant;
  size?: SegmentedSize;
  /** Stretch to the container width, segments sharing it equally. */
  block?: boolean;
  disabled?: boolean;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  /** Accessible name when no `label` is given. */
  ariaLabel?: string;
}

/**
 * Single-choice segmented control on the ARIA radio pattern:
 * `role="radiogroup"` with `role="radio"` segments, roving tabindex, and
 * arrow keys that move and select (skipping disabled options, wrapping
 * around; Home/End jump to the ends). Selection is shown with line work
 * only — a double-line frame in 'joined', an inset chip frame in
 * 'inset' — never a fill.
 */
export const Segmented = forwardRef<HTMLDivElement, SegmentedProps>(
  function Segmented(
    {
      id,
      options,
      value: valueProp,
      defaultValue,
      onValueChange,
      variant = 'joined',
      size = 'md',
      block = false,
      disabled = false,
      label,
      helperText,
      error,
      ariaLabel,
      className,
      onKeyDown,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const rootId = id ?? autoId;
    const labelId = label ? `${rootId}-label` : undefined;
    const helperId = helperText ? `${rootId}-helper` : undefined;
    const errorId = error ? `${rootId}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
      undefined;
    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

    const normalized: SegmentedOption[] = options.map((option) =>
      typeof option === 'string'
        ? { label: option, value: option }
        : option
    );
    const firstEnabled = normalized.find(
      (option) => !option.disabled && !disabled
    )?.value;

    const isControlled = valueProp !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState(
      defaultValue ?? firstEnabled ?? ''
    );
    const value = isControlled ? valueProp : uncontrolledValue;

    const commit = (next: string) => {
      if (!isControlled) setUncontrolledValue(next);
      if (next !== value) onValueChange?.(next);
    };

    // Roving tabindex: the selected segment is tabbable; with no (or a
    // disabled) selection the first enabled segment takes that role.
    const selectedEnabled = normalized.some(
      (option) => option.value === value && !option.disabled && !disabled
    );
    const tabbableValue = selectedEnabled ? value : firstEnabled;

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || disabled) return;
      const keys = [
        'ArrowRight',
        'ArrowLeft',
        'ArrowDown',
        'ArrowUp',
        'Home',
        'End',
      ];
      if (!keys.includes(event.key)) return;

      const radios = Array.from(
        event.currentTarget.querySelectorAll<HTMLButtonElement>(
          '[role="radio"]:not(:disabled)'
        )
      );
      if (radios.length === 0) return;
      const currentIndex = radios.findIndex(
        (radio) => radio === document.activeElement
      );
      if (currentIndex < 0) return;

      const rtl = event.currentTarget.closest('[dir="rtl"]') !== null;
      let nextIndex = currentIndex;
      if (
        event.key === 'ArrowDown' ||
        event.key === (rtl ? 'ArrowLeft' : 'ArrowRight')
      ) {
        nextIndex = (currentIndex + 1) % radios.length;
      } else if (
        event.key === 'ArrowUp' ||
        event.key === (rtl ? 'ArrowRight' : 'ArrowLeft')
      ) {
        nextIndex = (currentIndex - 1 + radios.length) % radios.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = radios.length - 1;
      }

      const target = radios[nextIndex];
      const targetValue = target?.dataset.value;
      if (target && targetValue !== undefined) {
        event.preventDefault();
        target.focus();
        commit(targetValue);
      }
    };

    return (
      <div
        className={cn(
          'lk-segmented',
          `lk-segmented--${size}`,
          `lk-segmented--${variant}`,
          block && 'lk-segmented--block',
          isInvalid && 'lk-segmented--invalid',
          disabled && 'lk-segmented--disabled',
          className
        )}
        data-size={size}
        data-variant={variant}
      >
        {label && (
          <span id={labelId} className="lk-segmented-label">
            {label}
          </span>
        )}
        <div
          ref={ref}
          id={rootId}
          role="radiogroup"
          aria-label={label ? undefined : ariaLabel}
          aria-labelledby={labelId}
          aria-describedby={describedBy}
          aria-invalid={isInvalid || undefined}
          aria-orientation="horizontal"
          className={cn(
            'lk-segmented-track',
            `lk-segmented-track--${variant}`,
            block && 'lk-segmented-track--block'
          )}
          onKeyDown={handleKeyDown}
          {...rest}
        >
          {normalized.map((option) => {
            const selected = option.value === value;
            const optionDisabled = disabled || Boolean(option.disabled);
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={option.ariaLabel}
                data-value={option.value}
                data-selected={selected || undefined}
                disabled={optionDisabled}
                tabIndex={option.value === tabbableValue ? 0 : -1}
                className={cn(
                  'lk-segmented-item',
                  `lk-segmented-item--${size}`,
                  selected && 'lk-segmented-item--selected',
                  optionDisabled && 'lk-segmented-item--disabled'
                )}
                onClick={() => commit(option.value)}
              >
                {option.icon && (
                  <span className="lk-segmented-icon" aria-hidden="true">
                    {option.icon}
                  </span>
                )}
                <span className="lk-segmented-text">{option.label}</span>
              </button>
            );
          })}
        </div>
        {error && (
          <p id={errorId} role="alert" className="lk-segmented-error">
            {error}
          </p>
        )}
        {helperText && (
          <p id={helperId} className="lk-segmented-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
