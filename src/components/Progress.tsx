'use client';

import {
  forwardRef,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type ProgressVariant = 'default' | 'dashed' | 'double';
export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> {
  /**
   * Current value, clamped into [0, max]. Omit it (or pass null) for an
   * indeterminate bar.
   */
  value?: number | null;
  /** Default: 100. */
  max?: number;
  /** Force the indeterminate state regardless of value. */
  indeterminate?: boolean;
  /** Visible label above the track; also names the progressbar. */
  label?: ReactNode;
  /** Show the percentage (or formatValue output) beside the label. */
  showValue?: boolean;
  /** Formats the displayed value and aria-valuetext. */
  formatValue?: (percent: number, value: number, max: number) => string;
  size?: ProgressSize;
  /** Line style of the track frame. Default: 'default'. */
  variant?: ProgressVariant;
  /** Accessible name when no label is given. Default: '진행률'. */
  ariaLabel?: string;
  'aria-label'?: string;
}

/**
 * Progress shown as line work, never a filled block: the bar is a hatched
 * (repeating-linear-gradient) segment inside a line frame, sized by an
 * inline width percentage. Indeterminate bars omit aria-valuenow and let
 * the lk-progress--indeterminate class drive the sliding hatch.
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  function Progress(
    {
      value,
      max = 100,
      indeterminate = false,
      label,
      showValue = false,
      formatValue,
      size = 'md',
      variant = 'default',
      ariaLabel = '진행률',
      'aria-label': ariaLabelAttr,
      className,
      ...rest
    },
    ref
  ) {
    const labelId = useId();
    const safeMax = max > 0 ? max : 100;
    const isIndeterminate =
      indeterminate || value === undefined || value === null || Number.isNaN(value);
    const clamped = isIndeterminate
      ? 0
      : Math.min(Math.max(value, 0), safeMax);
    const percent = (clamped / safeMax) * 100;
    const valueText = isIndeterminate
      ? undefined
      : formatValue
        ? formatValue(percent, clamped, safeMax)
        : `${Math.round(percent)}%`;
    const showHeader = label !== undefined || (showValue && !isIndeterminate);

    return (
      <div
        ref={ref}
        className={cn(
          'lk-progress',
          `lk-progress--${variant}`,
          `lk-progress--${size}`,
          isIndeterminate && 'lk-progress--indeterminate',
          className
        )}
        {...rest}
      >
        {showHeader && (
          <div className="lk-progress-header">
            {label !== undefined && (
              <span id={labelId} className="lk-progress-label">
                {label}
              </span>
            )}
            {showValue && !isIndeterminate && (
              <span className="lk-progress-value">{valueText}</span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-label={
            label === undefined ? (ariaLabelAttr ?? ariaLabel) : undefined
          }
          aria-labelledby={label !== undefined ? labelId : undefined}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          aria-valuenow={isIndeterminate ? undefined : clamped}
          aria-valuetext={formatValue ? valueText : undefined}
          className="lk-progress-track"
        >
          <div
            aria-hidden="true"
            data-state={
              isIndeterminate
                ? 'indeterminate'
                : clamped >= safeMax
                  ? 'complete'
                  : 'loading'
            }
            className="lk-progress-bar"
            style={isIndeterminate ? undefined : { width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }
);
