import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type StatisticVariant = 'default' | 'boxed' | 'dashed' | 'double';
export type StatisticSize = 'sm' | 'md' | 'lg';
export type StatisticAlign = 'left' | 'center' | 'right';
export type StatisticDeltaDirection = 'up' | 'down' | 'flat';

export interface StatisticProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'prefix'> {
  /** Caption above the value, in the mono uppercase label style. */
  label?: ReactNode;
  /**
   * The figure itself. Numbers are grouped (thousands separators) and
   * rendered with tabular numerals; strings are shown as given.
   */
  value: number | string;
  /** Fraction digits for a numeric value. Default: as given. */
  precision?: number;
  /** Thousands grouping for a numeric value. Default: true. */
  groupSeparator?: boolean;
  /** Locale for number formatting, e.g. 'ko-KR'. Default: runtime locale. */
  locale?: string;
  /** Overrides the built-in number formatting entirely. */
  formatValue?: (value: number) => string;
  /** Unit or symbol before the value, e.g. '₩'. */
  prefix?: ReactNode;
  /** Unit or symbol after the value, e.g. '건' or '%'. */
  suffix?: ReactNode;
  /**
   * Signed change shown under the value with a line-drawn arrow and a
   * direction line style: solid underline for up, dashed for down,
   * dotted for flat. No color or fill encodes the direction.
   */
  delta?: number;
  /** Fraction digits for delta. Default: `precision`, else as given. */
  deltaPrecision?: number;
  /** Unit after the delta figure, e.g. '%'. */
  deltaSuffix?: ReactNode;
  /** Caption beside the delta, e.g. '전월 대비'. */
  deltaLabel?: ReactNode;
  /**
   * Direction shown by the arrow/line style. Defaults to the sign of
   * `delta`; override when the sign alone does not say which way the
   * figure moved.
   */
  deltaDirection?: StatisticDeltaDirection;
  /**
   * Accessible name of the delta. Default: '증가/감소/변화 없음' plus the
   * signed figure, matching the resolved direction.
   */
  deltaAriaLabel?: string;
  /** Footnote under the delta row. */
  description?: ReactNode;
  size?: StatisticSize;
  /**
   * Frame line style. 'default' is a single top rule; 'boxed', 'dashed'
   * and 'double' draw a full sharp frame around the statistic.
   */
  variant?: StatisticVariant;
  align?: StatisticAlign;
}

function formatNumber(
  value: number,
  precision: number | undefined,
  groupSeparator: boolean,
  locale: string | undefined
): string {
  return new Intl.NumberFormat(locale, {
    useGrouping: groupSeparator,
    minimumFractionDigits: precision ?? 0,
    maximumFractionDigits: precision ?? 20,
  }).format(value);
}

const DELTA_WORD: Record<StatisticDeltaDirection, string> = {
  up: '증가',
  down: '감소',
  flat: '변화 없음',
};

/** Line-drawn arrow (stroke only, square caps) — never a filled triangle. */
function DeltaArrow({ direction }: { direction: StatisticDeltaDirection }) {
  const points =
    direction === 'up'
      ? 'M2 10 L10 2 M5 2 H10 V7'
      : direction === 'down'
        ? 'M2 2 L10 10 M10 5 V10 H5'
        : 'M2 6 H10 M7 3 L10 6 L7 9';
  return (
    <svg
      className="lk-statistic-delta-arrow"
      viewBox="0 0 12 12"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * A headline figure: label, tabular-nums value with prefix/suffix, and an
 * optional delta whose direction is carried by a stroke arrow plus the
 * underline style (solid up / dashed down / dotted flat), never by fill
 * or a second color.
 */
export const Statistic = forwardRef<HTMLDivElement, StatisticProps>(
  function Statistic(
    {
      label,
      value,
      precision,
      groupSeparator = true,
      locale,
      formatValue,
      prefix,
      suffix,
      delta,
      deltaPrecision,
      deltaSuffix,
      deltaLabel,
      deltaDirection,
      deltaAriaLabel,
      description,
      size = 'md',
      variant = 'default',
      align = 'left',
      className,
      ...rest
    },
    ref
  ) {
    const valueText =
      typeof value === 'number'
        ? formatValue
          ? formatValue(value)
          : formatNumber(value, precision, groupSeparator, locale)
        : value;

    const direction: StatisticDeltaDirection | undefined =
      delta === undefined
        ? undefined
        : (deltaDirection ??
          (delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat'));
    const deltaText =
      delta === undefined
        ? undefined
        : `${delta > 0 ? '+' : ''}${formatNumber(
            delta,
            deltaPrecision ?? precision,
            groupSeparator,
            locale
          )}`;

    return (
      <div
        ref={ref}
        className={cn(
          'lk-statistic',
          `lk-statistic--${variant}`,
          `lk-statistic--${size}`,
          `lk-statistic--align-${align}`,
          className
        )}
        {...rest}
      >
        {label !== undefined && (
          <div className="lk-statistic-label">{label}</div>
        )}
        <div className="lk-statistic-value">
          {prefix !== undefined && (
            <span className="lk-statistic-prefix">{prefix}</span>
          )}
          <span className="lk-statistic-number lk-num">{valueText}</span>
          {suffix !== undefined && (
            <span className="lk-statistic-suffix">{suffix}</span>
          )}
        </div>
        {delta !== undefined && direction !== undefined && (
          <div className="lk-statistic-delta-row">
            <span
              className={cn(
                'lk-statistic-delta',
                `lk-statistic-delta--${direction}`
              )}
              data-direction={direction}
            >
              <span className="lk-sr-only">
                {deltaAriaLabel ??
                  `${DELTA_WORD[direction]} ${deltaText}${
                    typeof deltaSuffix === 'string' ? deltaSuffix : ''
                  }`}
              </span>
              <span aria-hidden="true" className="lk-statistic-delta-visual">
                <DeltaArrow direction={direction} />
                <span className="lk-statistic-delta-value lk-num">
                  {deltaText}
                  {deltaSuffix !== undefined && (
                    <span className="lk-statistic-delta-suffix">
                      {deltaSuffix}
                    </span>
                  )}
                </span>
              </span>
            </span>
            {deltaLabel !== undefined && (
              <span className="lk-statistic-delta-label">{deltaLabel}</span>
            )}
          </div>
        )}
        {description !== undefined && (
          <div className="lk-statistic-description">{description}</div>
        )}
      </div>
    );
  }
);
