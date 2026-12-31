'use client';

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type InputNumberSize = 'sm' | 'md' | 'lg';
export type InputNumberVariant = 'default' | 'underline' | 'dashed';

export interface InputNumberProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'size' | 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
  > {
  /** Controlled value. `null` means empty. Omit for uncontrolled behavior. */
  value?: number | null;
  /** Initial value when uncontrolled. Default: empty (`null`). */
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Stepper / arrow-key increment. Default: 1. */
  step?: number;
  /**
   * Decimal places kept when committing a value. When omitted, the
   * precision is inferred from `step` (e.g. step 0.1 keeps one decimal).
   */
  precision?: number;
  /** Formats the committed value for display (e.g. thousands separators). */
  formatter?: (value: number) => string;
  /**
   * Parses typed text back into a number. Return `null` for text that is
   * not a number; it is kept while typing and reverted on blur.
   * Default: strips commas/spaces, then `Number(...)`.
   */
  parser?: (text: string) => number | null;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: InputNumberSize;
  variant?: InputNumberVariant;
  /** Show the − / + stepper buttons. Default: true. */
  controls?: boolean;
  /** Accessible name of the decrement stepper. Default: '값 감소'. */
  decrementLabel?: string;
  /** Accessible name of the increment stepper. Default: '값 증가'. */
  incrementLabel?: string;
  /** Root class. `className` goes to the input itself. */
  containerClassName?: string;
}

function decimalsOf(n: number): number {
  const text = String(n);
  const dot = text.indexOf('.');
  return dot === -1 ? 0 : text.length - dot - 1;
}

function defaultParser(text: string): number | null {
  const cleaned = text.replace(/[,\s]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') {
    return null;
  }
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Numeric field with line-only − / + steppers. The input is a text field
 * with `role="spinbutton"` (so `formatter`/`parser` can show grouped or
 * suffixed values a native number input cannot), exposing
 * aria-valuenow/min/max. Typing commits every parseable value; clamping
 * to min/max and reformatting happen on blur. ArrowUp/ArrowDown step by
 * `step` (Shift: ×10), PageUp/PageDown by ×10, Home/End jump to min/max.
 * Empty text commits `null`.
 */
export const InputNumber = forwardRef<HTMLInputElement, InputNumberProps>(
  function InputNumber(
    {
      id,
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min,
      max,
      step = 1,
      precision,
      formatter,
      parser,
      label,
      helperText,
      error,
      size = 'md',
      variant = 'default',
      controls = true,
      decrementLabel = '값 감소',
      incrementLabel = '값 증가',
      disabled,
      readOnly,
      className,
      containerClassName,
      onChange,
      onBlur,
      onFocus,
      onKeyDown,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      'aria-valuetext': ariaValueText,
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

    const isControlled = valueProp !== undefined;
    const [uncontrolledValue, setUncontrolledValue] =
      useState<number | null>(defaultValue);
    const value = isControlled ? valueProp : uncontrolledValue;

    const effectivePrecision = precision ?? decimalsOf(step);

    const format = (v: number | null): string => {
      if (v === null) return '';
      if (formatter) return formatter(v);
      return precision !== undefined ? v.toFixed(precision) : String(v);
    };

    // Text being typed; `null` means "mirror the committed value".
    const [draft, setDraft] = useState<string | null>(null);
    const focusedRef = useRef(false);
    const text = draft ?? format(value);

    // External value changes while not editing drop any stale draft.
    useEffect(() => {
      if (!focusedRef.current) setDraft(null);
    }, [value]);

    const normalize = (v: number): number => {
      const rounded = Number(v.toFixed(Math.max(effectivePrecision, 0)));
      // Avoid -0 leaking into aria-valuenow / onValueChange.
      return rounded === 0 ? 0 : rounded;
    };

    const clamp = (v: number): number => {
      let next = v;
      if (min !== undefined) next = Math.max(min, next);
      if (max !== undefined) next = Math.min(max, next);
      return normalize(next);
    };

    const commit = (next: number | null) => {
      if (!isControlled) setUncontrolledValue(next);
      if (next !== value) onValueChange?.(next);
    };

    const parse = (raw: string): number | null =>
      parser ? parser(raw) : defaultParser(raw);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const raw = event.currentTarget.value;
      setDraft(raw);
      if (raw.trim() === '') {
        commit(null);
      } else {
        const parsed = parse(raw);
        // Unparseable text stays in the field but commits nothing;
        // it is reverted to the formatted value on blur.
        if (parsed !== null && Number.isFinite(parsed)) {
          commit(normalize(parsed));
        }
      }
      onChange?.(event);
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      focusedRef.current = false;
      if (value !== null) commit(clamp(value));
      setDraft(null);
      onBlur?.(event);
    };

    const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
      focusedRef.current = true;
      onFocus?.(event);
    };

    const stepBy = (delta: number) => {
      if (disabled || readOnly) return;
      const base = value ?? 0;
      commit(clamp(base + delta));
      setDraft(null);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      if (
        event.defaultPrevented ||
        disabled ||
        readOnly ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      const big = step * 10;
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          stepBy(event.shiftKey ? big : step);
          break;
        case 'ArrowDown':
          event.preventDefault();
          stepBy(event.shiftKey ? -big : -step);
          break;
        case 'PageUp':
          event.preventDefault();
          stepBy(big);
          break;
        case 'PageDown':
          event.preventDefault();
          stepBy(-big);
          break;
        case 'Home':
          if (min !== undefined) {
            event.preventDefault();
            commit(clamp(min));
            setDraft(null);
          }
          break;
        case 'End':
          if (max !== undefined) {
            event.preventDefault();
            commit(clamp(max));
            setDraft(null);
          }
          break;
        default:
          break;
      }
    };

    const atMin = value !== null && min !== undefined && value <= min;
    const atMax = value !== null && max !== undefined && value >= max;
    const steppersDisabled = Boolean(disabled || readOnly);

    const control = (
      <div
        className={cn(
          'lk-input-number-control',
          variant !== 'default' && `lk-input-number-control--${variant}`,
          isInvalid && 'lk-input-number-control--invalid',
          disabled && 'lk-input-number-control--disabled'
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="text"
          role="spinbutton"
          inputMode={effectivePrecision > 0 ? 'decimal' : 'numeric'}
          autoComplete="off"
          value={text}
          disabled={disabled}
          readOnly={readOnly}
          aria-valuenow={value ?? undefined}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={
            ariaValueText ?? (value !== null ? format(value) : undefined)
          }
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
          data-size={size}
          data-variant={variant}
          className={cn(
            'lk-input-number-input',
            `lk-input-number-input--${size}`,
            variant !== 'default' && `lk-input-number-input--${variant}`,
            isInvalid && 'lk-input-number-input--invalid',
            className
          )}
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        {controls && (
          <span className="lk-input-number-steppers">
            <button
              type="button"
              tabIndex={-1}
              aria-label={decrementLabel}
              disabled={steppersDisabled || atMin}
              className="lk-input-number-step lk-input-number-step--decrement"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => stepBy(-step)}
            >
              <span
                className="lk-input-number-step-icon lk-input-number-step-icon--minus"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              tabIndex={-1}
              aria-label={incrementLabel}
              disabled={steppersDisabled || atMax}
              className="lk-input-number-step lk-input-number-step--increment"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => stepBy(step)}
            >
              <span
                className="lk-input-number-step-icon lk-input-number-step-icon--plus"
                aria-hidden="true"
              />
            </button>
          </span>
        )}
      </div>
    );

    return (
      <div
        className={cn(
          'lk-input-number',
          `lk-input-number--${size}`,
          variant !== 'default' && `lk-input-number--${variant}`,
          isInvalid && 'lk-input-number--invalid',
          disabled && 'lk-input-number--disabled',
          containerClassName
        )}
        data-size={size}
        data-variant={variant}
      >
        {label && (
          <label htmlFor={inputId} className="lk-input-number-label">
            {label}
          </label>
        )}
        {control}
        {error && (
          <p id={errorId} role="alert" className="lk-input-number-error">
            {error}
          </p>
        )}
        {helperText && (
          <p id={helperId} className="lk-input-number-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
