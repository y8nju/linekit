'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  /** Tooltip body. Plain text is recommended (role="tooltip"). */
  content: ReactNode;
  placement?: TooltipPlacement;
  /** Show delay in ms for hover and focus. Default: 300. */
  delay?: number;
  /** Controlled open state. Omit for uncontrolled hover/focus behavior. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  /** Trigger element. Receives aria-describedby while the tooltip is open. */
  children: ReactNode;
}

type TriggerProps = {
  'aria-describedby'?: string;
};

/**
 * Line-only tooltip. Absolutely positioned against an inline-flex wrapper
 * (no portal), shown on hover and keyboard focus, dismissed with Escape.
 * Escape suppresses re-opening until the pointer leaves / focus moves away,
 * so the tooltip does not fight the user.
 */
export function Tooltip({
  content,
  placement = 'top',
  delay = 300,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}: TooltipProps) {
  const tooltipId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [suppressed, setSuppressed] = useState(false);

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleOpen = useCallback(() => {
    if (suppressed) return;
    clearTimer();
    if (delay <= 0) {
      setOpen(true);
      return;
    }
    timerRef.current = setTimeout(() => setOpen(true), delay);
  }, [clearTimer, delay, setOpen, suppressed]);

  const close = useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer, setOpen]);

  useEffect(() => clearTimer, [clearTimer]);

  const child = Children.only(children);
  const trigger = isValidElement(child)
    ? (child as ReactElement<TriggerProps>)
    : null;

  const describedBy = [trigger?.props['aria-describedby'], open ? tooltipId : null]
    .filter(Boolean)
    .join(' ');

  // Hover/focus/key handlers live on the wrapper (events bubble from the
  // trigger); only aria-describedby is cloned onto the trigger itself.
  const wrapperHandlers = {
    onMouseEnter: scheduleOpen,
    onMouseLeave: () => {
      setSuppressed(false);
      close();
    },
    onFocus: scheduleOpen,
    onBlur: () => {
      setSuppressed(false);
      close();
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setSuppressed(true);
        close();
      }
    },
  };

  return (
    <span className="lk-tooltip-wrap" {...wrapperHandlers}>
      {trigger ? (
        cloneElement(trigger, {
          'aria-describedby': describedBy || undefined,
        })
      ) : (
        <span tabIndex={0} aria-describedby={describedBy || undefined}>
          {children}
        </span>
      )}
      {open && (
        <span
          role="tooltip"
          id={tooltipId}
          className={cn('lk-tooltip', `lk-tooltip--${placement}`, className)}
        >
          {content}
          <span className="lk-tooltip-arrow" aria-hidden="true" />
        </span>
      )}
    </span>
  );
}
