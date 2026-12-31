'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type RadioSize = 'sm' | 'md';
export type RadioGroupOrientation = 'vertical' | 'horizontal';

interface RadioGroupContextValue {
  value: string;
  setValue: (next: string) => void;
  name: string;
  disabled: boolean;
  size: RadioSize;
  /** First enabled radio value, so the group stays keyboard-reachable
   *  even when nothing is selected yet (roving tabindex). */
  firstValue: string;
  registerRadio: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroupContext(componentName: string): RadioGroupContextValue {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error(`${componentName} must be used within <RadioGroup>.`);
  }
  return ctx;
}

export interface RadioGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared native input name; auto-generated when omitted. */
  name?: string;
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  orientation?: RadioGroupOrientation;
  size?: RadioSize;
}

export function RadioGroup({
  value,
  defaultValue = '',
  onValueChange,
  name,
  label,
  helperText,
  error,
  disabled = false,
  orientation = 'vertical',
  size = 'md',
  className,
  children,
  onKeyDown,
  'aria-describedby': ariaDescribedBy,
  ...rest
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [firstValue, setFirstValue] = useState('');
  const autoId = useId();
  const groupName = name ?? `lk-radio-${autoId}`;
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const setValue = useCallback(
    (next: string) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    },
    [isControlled, onValueChange]
  );

  const registerRadio = useCallback((radioValue: string) => {
    setFirstValue((prev) => (prev === '' ? radioValue : prev));
  }, []);

  const ctx = useMemo<RadioGroupContextValue>(
    () => ({
      value: currentValue,
      setValue,
      name: groupName,
      disabled,
      size,
      firstValue,
      registerRadio,
    }),
    [currentValue, setValue, groupName, disabled, size, firstValue, registerRadio]
  );

  const labelId = label ? `${autoId}-label` : undefined;
  const helperId = helperText ? `${autoId}-helper` : undefined;
  const errorId = error ? `${autoId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') || undefined;

  // Native same-name radios already move with arrow keys in browsers;
  // handling it explicitly keeps behavior identical everywhere
  // (and makes Home/End work). Selection follows focus, per ARIA radio pattern.
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;

    const radios = Array.from(
      e.currentTarget.querySelectorAll<HTMLInputElement>(
        'input[type="radio"]:not(:disabled)'
      )
    );
    if (radios.length === 0) return;
    const currentIndex = radios.findIndex(
      (radio) => radio === document.activeElement
    );
    if (currentIndex < 0) return;

    let nextIndex = currentIndex;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % radios.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + radios.length) % radios.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = radios.length - 1;
    }

    const target = radios[nextIndex];
    if (target) {
      e.preventDefault();
      target.focus();
      target.click();
    }
  };

  return (
    <RadioGroupContext.Provider value={ctx}>
      <div className={cn('lk-field', className)}>
        {label && (
          <span id={labelId} className="lk-field-label">
            {label}
          </span>
        )}
        <div
          role="radiogroup"
          aria-labelledby={labelId}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-orientation={orientation}
          onKeyDown={handleKeyDown}
          className={cn(
            'lk-radio-group',
            `lk-radio-group--${orientation}`,
            disabled && 'lk-radio-group--disabled'
          )}
          {...rest}
        >
          {children}
        </div>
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
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'type' | 'size' | 'value' | 'checked' | 'defaultChecked' | 'name'
  > {
  value: string;
  label?: ReactNode;
  description?: ReactNode;
  size?: RadioSize;
  containerClassName?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    id,
    value,
    label,
    description,
    size: sizeProp,
    disabled: disabledProp,
    onChange,
    className,
    containerClassName,
    ...rest
  },
  ref
) {
  const ctx = useRadioGroupContext('Radio');
  const autoId = useId();
  const inputId = id ?? autoId;
  const size = sizeProp ?? ctx.size;
  const disabled = disabledProp ?? ctx.disabled;
  const checked = ctx.value === value;
  const { registerRadio } = ctx;

  useEffect(() => {
    if (!disabled) {
      registerRadio(value);
    }
  }, [disabled, registerRadio, value]);

  // Roving tabindex: selected radio is tabbable; with no selection the
  // first enabled radio takes that role.
  const isTabbable = checked || (ctx.value === '' && ctx.firstValue === value);

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'lk-radio',
        `lk-radio--${size}`,
        disabled && 'lk-radio--disabled',
        containerClassName
      )}
    >
      <span className="lk-radio-control">
        <input
          ref={ref}
          id={inputId}
          type="radio"
          name={ctx.name}
          value={value}
          checked={checked}
          disabled={disabled}
          tabIndex={isTabbable ? 0 : -1}
          onChange={(e) => {
            onChange?.(e);
            if (e.target.checked) {
              ctx.setValue(value);
            }
          }}
          className={cn('lk-radio-input', className)}
          {...rest}
        />
        <span className="lk-radio-box" aria-hidden="true">
          <span className="lk-radio-dot" />
        </span>
      </span>
      {(label || description) && (
        <span className="lk-radio-text">
          {label && <span className="lk-radio-label">{label}</span>}
          {description && (
            <span className="lk-radio-description">{description}</span>
          )}
        </span>
      )}
    </label>
  );
});
