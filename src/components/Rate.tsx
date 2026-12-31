'use client';

import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type RateSize = 'sm' | 'md' | 'lg';
export type RateVariant = 'default' | 'dashed' | 'double';

export interface RateProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    'onChange' | 'defaultValue' | 'role'
  > {
  /** Controlled value, 0–count. Omit for uncontrolled behavior. */
  value?: number;
  /** Initial value when uncontrolled. Default: 0. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Number of square marks. Default: 5. */
  count?: number;
  /** Allow half marks (0.5 steps, left-half hatching). Default: false. */
  allowHalf?: boolean;
  /** Clicking the current value again clears it to 0. Default: true. */
  allowClear?: boolean;
  /** Fires with the hovered value, or `null` when the pointer leaves. */
  onHoverChange?: (value: number | null) => void;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: RateSize;
  /** Frame line of the empty marks. Default: 'default'. */
  variant?: RateVariant;
  readOnly?: boolean;
  disabled?: boolean;
  /** Accessible name when no `label` is given. Default: '평점'. */
  ariaLabel?: string;
  /** Formats aria-valuetext. Default: `${value} / ${count}`. */
  formatValueText?: (value: number, count: number) => string;
}

/**
 * Rating drawn as square line marks instead of stars: an empty square
 * fills with diagonal hatching (never a solid fill), and a half mark
 * hatches only its left half. The whole control is one `role="slider"`
 * (0–count), so arrow keys move by 1 (0.5 with allowHalf), Home clears
 * to 0 and End jumps to count; the marks themselves are pointer targets
 * hidden from assistive tech, which reads the slider value instead.
 */
export const Rate = forwardRef<HTMLDivElement, RateProps>(function Rate(
  {
    id,
    value: valueProp,
    defaultValue = 0,
    onValueChange,
    count = 5,
    allowHalf = false,
    allowClear = true,
    onHoverChange,
    label,
    helperText,
    error,
    size = 'md',
    variant = 'default',
    readOnly = false,
    disabled = false,
    ariaLabel = '평점',
    formatValueText,
    className,
    onKeyDown,
    onMouseLeave,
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
    [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;
  const isInvalid =
    Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const isControlled = valueProp !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const rawValue = isControlled ? valueProp : uncontrolledValue;
  const step = allowHalf ? 0.5 : 1;
  const normalize = (v: number) =>
    Math.min(count, Math.max(0, Math.round(v / step) * step));
  const value = normalize(rawValue);

  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const displayValue = hoverValue ?? value;
  const interactive = !disabled && !readOnly;

  const commit = (next: number) => {
    const normalized = normalize(next);
    if (!isControlled) setUncontrolledValue(normalized);
    if (normalized !== value) onValueChange?.(normalized);
  };

  /** Value a pointer position on mark `index` (1-based) selects. */
  const valueFromPointer = (
    event: MouseEvent<HTMLSpanElement>,
    index: number
  ): number => {
    if (!allowHalf) return index;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && event.clientX - rect.left < rect.width / 2) {
      return index - 0.5;
    }
    return index;
  };

  const handleMarkClick = (
    event: MouseEvent<HTMLSpanElement>,
    index: number
  ) => {
    if (!interactive) return;
    const next = valueFromPointer(event, index);
    commit(allowClear && next === value ? 0 : next);
  };

  const handleMarkHover = (
    event: MouseEvent<HTMLSpanElement>,
    index: number
  ) => {
    if (!interactive) return;
    const next = valueFromPointer(event, index);
    setHoverValue(next);
    onHoverChange?.(next);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    setHoverValue(null);
    onHoverChange?.(null);
    onMouseLeave?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (
      event.defaultPrevented ||
      !interactive ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }
    const rtl = event.currentTarget.closest('[dir="rtl"]') !== null;
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = value + (rtl ? -step : step);
        break;
      case 'ArrowLeft':
        next = value + (rtl ? step : -step);
        break;
      case 'ArrowUp':
        next = value + step;
        break;
      case 'ArrowDown':
        next = value - step;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = count;
        break;
      default:
        return;
    }
    event.preventDefault();
    commit(next);
  };

  const valueText = formatValueText
    ? formatValueText(value, count)
    : `${value} / ${count}`;

  return (
    <div
      className={cn(
        'lk-rate',
        `lk-rate--${size}`,
        variant !== 'default' && `lk-rate--${variant}`,
        isInvalid && 'lk-rate--invalid',
        disabled && 'lk-rate--disabled',
        readOnly && 'lk-rate--readonly',
        className
      )}
      data-size={size}
      data-variant={variant}
    >
      {label && (
        <span id={labelId} className="lk-rate-label">
          {label}
        </span>
      )}
      <div
        ref={ref}
        id={rootId}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label ? undefined : ariaLabel}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        aria-invalid={isInvalid || undefined}
        aria-valuemin={0}
        aria-valuemax={count}
        aria-valuenow={value}
        aria-valuetext={valueText}
        aria-readonly={readOnly || undefined}
        aria-disabled={disabled || undefined}
        className="lk-rate-control"
        onKeyDown={handleKeyDown}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        {Array.from({ length: count }, (_, i) => {
          const index = i + 1;
          const state =
            displayValue >= index
              ? 'full'
              : displayValue >= index - 0.5
                ? 'half'
                : 'empty';
          return (
            <span
              key={index}
              aria-hidden="true"
              data-state={state}
              className={cn(
                'lk-rate-mark',
                `lk-rate-mark--${state}`,
                hoverValue !== null && 'lk-rate-mark--hovering'
              )}
              onClick={(event) => handleMarkClick(event, index)}
              onMouseMove={(event) => handleMarkHover(event, index)}
            >
              <span className="lk-rate-mark-fill" />
            </span>
          );
        })}
      </div>
      {error && (
        <p id={errorId} role="alert" className="lk-rate-error">
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="lk-rate-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
