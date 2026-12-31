'use client';

import {
  forwardRef,
  type HTMLAttributes,
  type Key,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type StepsStatus = 'finish' | 'process' | 'wait' | 'error';
export type StepsOrientation = 'horizontal' | 'vertical';
export type StepsSize = 'sm' | 'md';
export type StepsVariant = 'default' | 'boxed';

export interface StepItem {
  title: ReactNode;
  description?: ReactNode;
  /**
   * Replaces the marker glyph (number / check / cross) inside the square
   * marker. Decorative; hidden from assistive technology.
   */
  icon?: ReactNode;
  /**
   * Overrides the status derived from `current`: earlier steps finish,
   * the current step processes, later steps wait.
   */
  status?: StepsStatus;
  /** Only meaningful with `onChange`: this step cannot be selected. */
  disabled?: boolean;
  key?: Key;
}

export interface StepsProps
  extends Omit<HTMLAttributes<HTMLOListElement>, 'onChange'> {
  items: StepItem[];
  /** Index of the current (process) step. Default: 0. */
  current?: number;
  /**
   * Status of the current step, e.g. 'error' when validation failed there.
   * An item-level `status` still wins. Default: 'process'.
   */
  status?: StepsStatus;
  orientation?: StepsOrientation;
  size?: StepsSize;
  /**
   * 'default' connects the square markers with a line (solid after a
   * finished step, dashed otherwise). 'boxed' drops the connector and
   * frames each step in a sharp box whose line style carries its status.
   */
  variant?: StepsVariant;
  /**
   * Makes every enabled step a button and reports the clicked index.
   * Without it the steps are a plain ordered list.
   */
  onChange?: (current: number) => void;
  /** Accessible name of the list. Default: '단계'. */
  ariaLabel?: string;
}

/** Check drawn as a stroke inside the square marker — never a fill. */
function CheckGlyph() {
  return (
    <svg
      className="lk-steps-glyph"
      viewBox="0 0 12 12"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 6.5 L4.8 9.5 L10 2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Cross drawn as two strokes, marking an error step without a fill. */
function CrossGlyph() {
  return (
    <svg
      className="lk-steps-glyph"
      viewBox="0 0 12 12"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 3 L9 9 M9 3 L3 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Progress through a sequence. Each step is a sharp square marker —
 * check stroke when finished, strong border + number for the current
 * step (`aria-current="step"`), dashed border while waiting, cross
 * stroke on error — joined by a connector that is solid after a
 * finished step and dashed otherwise. Passing `onChange` turns the
 * steps into buttons.
 */
export const Steps = forwardRef<HTMLOListElement, StepsProps>(function Steps(
  {
    items,
    current = 0,
    status = 'process',
    orientation = 'horizontal',
    size = 'md',
    variant = 'default',
    onChange,
    ariaLabel = '단계',
    className,
    ...rest
  },
  ref
) {
  if (items.length === 0) return null;

  const statusOf = (item: StepItem, index: number): StepsStatus =>
    item.status ??
    (index < current ? 'finish' : index === current ? status : 'wait');

  // aria-current="step" sits on the process step; when the current step
  // is in error (so nothing processes) it stays on `current`.
  const processIndex = items.findIndex(
    (item, index) => statusOf(item, index) === 'process'
  );
  const currentIndex = processIndex >= 0 ? processIndex : current;

  return (
    <ol
      ref={ref}
      aria-label={ariaLabel}
      className={cn(
        'lk-steps',
        `lk-steps--${orientation}`,
        `lk-steps--${size}`,
        `lk-steps--${variant}`,
        className
      )}
      {...rest}
    >
      {items.map((item, index) => {
        const stepStatus = statusOf(item, index);
        const isCurrent = index === currentIndex;
        const clickable = onChange !== undefined;

        const head = (
          <>
            <span className="lk-steps-marker" aria-hidden="true">
              {item.icon !== undefined ? (
                <span className="lk-steps-icon">{item.icon}</span>
              ) : stepStatus === 'finish' ? (
                <CheckGlyph />
              ) : stepStatus === 'error' ? (
                <CrossGlyph />
              ) : (
                <span className="lk-steps-number lk-num">{index + 1}</span>
              )}
            </span>
            <span className="lk-steps-content">
              <span className="lk-steps-title">{item.title}</span>
              {item.description !== undefined && (
                <span className="lk-steps-description">
                  {item.description}
                </span>
              )}
            </span>
          </>
        );

        return (
          <li
            key={item.key ?? index}
            data-status={stepStatus}
            aria-current={!clickable && isCurrent ? 'step' : undefined}
            className={cn(
              'lk-steps-item',
              `lk-steps-item--${stepStatus}`,
              item.disabled && 'lk-steps-item--disabled'
            )}
          >
            {clickable ? (
              <button
                type="button"
                disabled={item.disabled}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => onChange(index)}
                className="lk-steps-head"
              >
                {head}
              </button>
            ) : (
              <span className="lk-steps-head">{head}</span>
            )}
            {index < items.length - 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  'lk-steps-connector',
                  stepStatus === 'finish'
                    ? 'lk-steps-connector--solid'
                    : 'lk-steps-connector--dashed'
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
});
