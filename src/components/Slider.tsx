'use client';

import {
  forwardRef,
  useId,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type SliderSize = 'sm' | 'md' | 'lg';
export type SliderVariant = 'default' | 'dashed' | 'double';

export interface SliderProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
  > {
  /** Controlled value. Omit for uncontrolled behavior. */
  value?: number;
  /** Initial value when uncontrolled. Default: min. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  /** Show the current value next to the label. */
  showValue?: boolean;
  /**
   * Formats the shown value (e.g. `(v) => `${v}%``). When it returns a
   * string it is also used as aria-valuetext unless one is passed directly.
   */
  formatValue?: (value: number) => ReactNode;
  size?: SliderSize;
  variant?: SliderVariant;
  /** Root (`lk-slider`) class. `className` goes to the input itself. */
  containerClassName?: string;
}

/**
 * Line-only slider on a native `input[type="range"]`, so slider semantics
 * come from the platform; keyboard stepping (arrows, Home/End,
 * PageUp/PageDown) is normalized in `handleKeyDown`. The root exposes
 * `--lk-slider-percent` (0%–100%) so CSS can
 * draw the elapsed portion of the track as a heavier line or hatching
 * without any fill. The thumb is an empty square.
 */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    id,
    value: valueProp,
    defaultValue,
    onValueChange,
    onChange,
    onKeyDown,
    min = 0,
    max = 100,
    step = 1,
    label,
    helperText,
    error,
    showValue = false,
    formatValue,
    size = 'md',
    variant = 'default',
    disabled,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    'aria-valuetext': ariaValueText,
    style,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;
  const isInvalid =
    Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? min
  );
  const value = valueProp ?? uncontrolledValue;
  const percent =
    max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;

  const formatted = formatValue ? formatValue(value) : value;
  const valueText =
    ariaValueText ?? (typeof formatted === 'string' ? formatted : undefined);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.valueAsNumber;
    if (!Number.isNaN(next)) {
      if (valueProp === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
    }
    onChange?.(event);
  };

  // Keyboard stepping is handled explicitly (instead of relying on each
  // browser's native range behavior) so increments are consistent:
  // arrows ±step, PageUp/PageDown ±10% of the range, Home/End to the ends.
  // The new value is written back through the DOM input and announced with
  // input/change events, exactly as a native step would, so onChange and
  // onValueChange both fire through the normal path.
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (
      event.defaultPrevented ||
      disabled ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }
    const pageStep = Math.max(step, (max - min) / 10);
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
      case 'PageUp':
        next = value + pageStep;
        break;
      case 'PageDown':
        next = value - pageStep;
        break;
      case 'Home':
        next = min;
        break;
      case 'End':
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    if (step > 0) {
      next = min + Math.round((next - min) / step) * step;
    }
    next = Math.min(max, Math.max(min, next));
    // Avoid floating point noise from fractional steps (0.30000000000004).
    next = Number(next.toFixed(10));
    if (next === value) return;

    const input = event.currentTarget;
    const valueSetter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    )?.set;
    if (valueSetter) {
      valueSetter.call(input, String(next));
    } else {
      input.value = String(next);
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  return (
    <div
      className={cn(
        'lk-slider',
        `lk-slider--${size}`,
        variant !== 'default' && `lk-slider--${variant}`,
        isInvalid && 'lk-slider--invalid',
        disabled && 'lk-slider--disabled',
        containerClassName
      )}
      data-size={size}
      data-variant={variant}
      style={
        {
          '--lk-slider-percent': `${percent}%`,
        } as CSSProperties
      }
    >
      {label && (
        <label htmlFor={inputId} className="lk-slider-label">
          {label}
        </label>
      )}
      {showValue && (
        // Decorative duplicate: the range itself announces its value.
        <span className="lk-slider-value" aria-hidden="true">
          {formatted}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        aria-valuetext={valueText}
        data-size={size}
        data-variant={variant}
        className={cn(
          'lk-slider-input',
          `lk-slider-input--${size}`,
          variant !== 'default' && `lk-slider-input--${variant}`,
          isInvalid && 'lk-slider-input--invalid',
          className
        )}
        style={style}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        {...rest}
      />
      {error && (
        <p id={errorId} role="alert" className="lk-slider-error">
          {error}
        </p>
      )}
      {helperText && (
        <p id={helperId} className="lk-slider-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
