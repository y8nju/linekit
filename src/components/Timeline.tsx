import {
  forwardRef,
  type HTMLAttributes,
  type Key,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type TimelineStatus = 'finish' | 'process' | 'wait' | 'error';
export type TimelineMode = 'left' | 'alternate';
export type TimelineSize = 'sm' | 'md';
export type TimelineVariant = 'default' | 'boxed';

export interface TimelineItem {
  title: ReactNode;
  description?: ReactNode;
  /** Timestamp shown above the title, in tabular numerals. */
  time?: ReactNode;
  /**
   * Replaces the marker glyph (check / inner square / cross) inside the
   * square marker. Decorative; hidden from assistive technology.
   */
  icon?: ReactNode;
  /**
   * Marker and connector line style: 'finish' is a double-line square
   * with a check stroke and a solid connector, 'process' a strong-line
   * square with an inner square, 'wait' a dashed square, 'error' a
   * strong square with a cross stroke. Default: 'finish'.
   */
  status?: TimelineStatus;
  key?: Key;
}

export interface TimelineProps extends HTMLAttributes<HTMLOListElement> {
  items: TimelineItem[];
  /**
   * 'left' runs the rail down the left edge; 'alternate' centers the
   * rail and alternates entries to either side of it. Default: 'left'.
   */
  mode?: TimelineMode;
  /** Show the items in reverse order (the array is not mutated). */
  reverse?: boolean;
  size?: TimelineSize;
  /**
   * 'default' leaves entries unframed beside the rail; 'boxed' frames
   * each entry in a sharp box whose line style carries its status.
   */
  variant?: TimelineVariant;
  /** Accessible name of the list. Default: '타임라인'. */
  ariaLabel?: string;
}

/** Check drawn as a stroke inside the square marker — never a fill. */
function CheckGlyph() {
  return (
    <svg
      className="lk-timeline-glyph"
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

/** Cross drawn as two strokes, marking an error entry without a fill. */
function CrossGlyph() {
  return (
    <svg
      className="lk-timeline-glyph"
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
 * A vertical history rail. Entries hang off square markers — double-line
 * with a check when finished, strong line with an inner square for the
 * current entry, dashed while waiting, cross on error — joined by a
 * connector that is solid after a finished entry and dashed otherwise.
 * `mode="alternate"` centers the rail and alternates sides.
 */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(
  function Timeline(
    {
      items,
      mode = 'left',
      reverse = false,
      size = 'md',
      variant = 'default',
      ariaLabel = '타임라인',
      className,
      ...rest
    },
    ref
  ) {
    if (items.length === 0) return null;

    const ordered = reverse ? [...items].reverse() : items;

    return (
      <ol
        ref={ref}
        aria-label={ariaLabel}
        className={cn(
          'lk-timeline',
          `lk-timeline--${mode}`,
          `lk-timeline--${size}`,
          `lk-timeline--${variant}`,
          className
        )}
        {...rest}
      >
        {ordered.map((item, index) => {
          const status = item.status ?? 'finish';
          const side =
            mode === 'alternate' ? (index % 2 === 0 ? 'left' : 'right') : 'left';
          return (
            <li
              key={item.key ?? index}
              data-status={status}
              className={cn(
                'lk-timeline-item',
                `lk-timeline-item--${status}`,
                `lk-timeline-item--${side}`
              )}
            >
              <span className="lk-timeline-rail" aria-hidden="true">
                <span className="lk-timeline-marker">
                  {item.icon !== undefined ? (
                    <span className="lk-timeline-icon">{item.icon}</span>
                  ) : status === 'finish' ? (
                    <CheckGlyph />
                  ) : status === 'error' ? (
                    <CrossGlyph />
                  ) : status === 'process' ? (
                    <span className="lk-timeline-marker-inner" />
                  ) : null}
                </span>
                {index < ordered.length - 1 && (
                  <span
                    className={cn(
                      'lk-timeline-connector',
                      status === 'finish'
                        ? 'lk-timeline-connector--solid'
                        : 'lk-timeline-connector--dashed'
                    )}
                  />
                )}
              </span>
              <span className="lk-timeline-content">
                {item.time !== undefined && (
                  <span className="lk-timeline-time lk-num">{item.time}</span>
                )}
                <span className="lk-timeline-title">{item.title}</span>
                {item.description !== undefined && (
                  <span className="lk-timeline-description">
                    {item.description}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    );
  }
);
