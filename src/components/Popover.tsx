'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import { usePortalTheme } from '../utils/usePortalTheme.js';

export type PopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type PopoverAlign = 'start' | 'center' | 'end';

export interface PopoverProps {
  /** Panel body. Rendered inside `lk-popover-body`. */
  content: ReactNode;
  /** Optional panel heading. Wired to the dialog via aria-labelledby. */
  title?: ReactNode;
  /** Accessible name for the dialog when no title is rendered. */
  'aria-label'?: string;
  placement?: PopoverPlacement;
  /** Alignment along the cross axis. Default: 'center'. */
  align?: PopoverAlign;
  /** Gap between trigger and panel in px. Default: 8. */
  offset?: number;
  /** Controlled open state. Omit for uncontrolled toggle behavior. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  /** Panel class. */
  className?: string;
  /** Trigger wrapper (`lk-popover-wrap`) class. */
  containerClassName?: string;
  /** Trigger element. Receives aria-haspopup/aria-expanded/aria-controls. */
  children: ReactNode;
}

type TriggerProps = {
  'aria-haspopup'?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
};

interface PanelPosition {
  top: number;
  left: number;
  /** Placement after viewport flipping; may differ from the prop. */
  placement: PopoverPlacement;
  /** Arrow offset (px) along the panel edge facing the trigger. */
  arrowOffset: number;
}

const VIEWPORT_MARGIN = 8;
const ARROW_EDGE_GAP = 12;

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function opposite(placement: PopoverPlacement): PopoverPlacement {
  switch (placement) {
    case 'top':
      return 'bottom';
    case 'bottom':
      return 'top';
    case 'left':
      return 'right';
    case 'right':
      return 'left';
  }
}

/**
 * Computes fixed-position coordinates for the panel. Flips to the opposite
 * side when the requested side cannot fit the panel but the opposite can
 * fit more of it, then clamps inside the viewport.
 */
function computePosition(
  trigger: DOMRect,
  panelWidth: number,
  panelHeight: number,
  placement: PopoverPlacement,
  align: PopoverAlign,
  offset: number
): PanelPosition {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const vertical = placement === 'top' || placement === 'bottom';

  const space = (side: PopoverPlacement): number => {
    switch (side) {
      case 'top':
        return trigger.top - offset - VIEWPORT_MARGIN;
      case 'bottom':
        return vh - trigger.bottom - offset - VIEWPORT_MARGIN;
      case 'left':
        return trigger.left - offset - VIEWPORT_MARGIN;
      case 'right':
        return vw - trigger.right - offset - VIEWPORT_MARGIN;
    }
  };

  const needed = vertical ? panelHeight : panelWidth;
  let actual = placement;
  if (space(placement) < needed && space(opposite(placement)) > space(placement)) {
    actual = opposite(placement);
  }

  let top: number;
  let left: number;
  if (actual === 'top' || actual === 'bottom') {
    top =
      actual === 'bottom'
        ? trigger.bottom + offset
        : trigger.top - offset - panelHeight;
    left =
      align === 'start'
        ? trigger.left
        : align === 'end'
          ? trigger.right - panelWidth
          : trigger.left + trigger.width / 2 - panelWidth / 2;
  } else {
    left =
      actual === 'right'
        ? trigger.right + offset
        : trigger.left - offset - panelWidth;
    top =
      align === 'start'
        ? trigger.top
        : align === 'end'
          ? trigger.bottom - panelHeight
          : trigger.top + trigger.height / 2 - panelHeight / 2;
  }

  left = clamp(left, VIEWPORT_MARGIN, vw - panelWidth - VIEWPORT_MARGIN);
  top = clamp(top, VIEWPORT_MARGIN, vh - panelHeight - VIEWPORT_MARGIN);

  const arrowOffset =
    actual === 'top' || actual === 'bottom'
      ? clamp(
          trigger.left + trigger.width / 2 - left,
          ARROW_EDGE_GAP,
          panelWidth - ARROW_EDGE_GAP
        )
      : clamp(
          trigger.top + trigger.height / 2 - top,
          ARROW_EDGE_GAP,
          panelHeight - ARROW_EDGE_GAP
        );

  return { top, left, placement: actual, arrowOffset };
}

/**
 * Non-modal popover dialog. The panel is portaled to <body> and positioned
 * with `position: fixed`, flipping/clamping at viewport edges and following
 * the trigger on scroll/resize. Opening moves focus into the panel (first
 * focusable element, else the panel itself); Escape and outside clicks
 * close it and return focus to the trigger. Tab is not trapped.
 */
export function Popover({
  content,
  title,
  'aria-label': ariaLabel,
  placement = 'bottom',
  align = 'center',
  offset = 8,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  className,
  containerClassName,
  children,
}: PopoverProps) {
  const panelId = useId();
  const titleId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  // The panel portals to <body>; carry the trigger section's LkTheme
  // accent / data-theme across so it does not fall back to the page theme.
  const portalTheme = usePortalTheme(wrapRef, open);
  const [position, setPosition] = useState<PanelPosition | null>(null);
  // Set when a close should hand focus back to the trigger; consumed by the
  // effect below once the panel actually unmounts (controlled parents may
  // keep it open, in which case focus must not move).
  const returnFocusRef = useRef(false);
  const wasOpenRef = useRef(open);
  const lastOutsideRef = useRef<{ target: EventTarget | null; time: number }>({
    target: null,
    time: 0,
  });

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );

  const close = useCallback(
    (returnFocus: boolean) => {
      returnFocusRef.current = returnFocus;
      setOpen(false);
    },
    [setOpen]
  );

  const updatePosition = useCallback(() => {
    const wrap = wrapRef.current;
    const panel = panelRef.current;
    if (!wrap || !panel) return;
    setPosition(
      computePosition(
        wrap.getBoundingClientRect(),
        panel.offsetWidth,
        panel.offsetHeight,
        placement,
        align,
        offset
      )
    );
  }, [placement, align, offset]);

  // Measure before paint so the panel never flashes at the wrong place.
  // Runs before paint, so a stale position from a previous open is never
  // shown; the panel also stays visibility:hidden until first measured.
  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  // Follow the trigger on scroll (any scroll container) and resize.
  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updatePosition);
    };
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, true);
    // Content-driven size changes (e.g. async content) also reposition.
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(schedule);
    if (observer) {
      if (panelRef.current) observer.observe(panelRef.current);
      if (wrapRef.current) observer.observe(wrapRef.current);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule, true);
      observer?.disconnect();
    };
  }, [open, updatePosition]);

  // Focus management on open/close transitions. The initial render (e.g.
  // defaultOpen) does not steal focus.
  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = open;
    if (open && !wasOpen) {
      const panel = panelRef.current;
      if (panel && !panel.contains(document.activeElement)) {
        const first = panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
        (first ?? panel).focus();
      }
    } else if (!open && wasOpen && returnFocusRef.current) {
      returnFocusRef.current = false;
      const trigger = wrapRef.current?.firstElementChild;
      if (trigger instanceof HTMLElement) trigger.focus();
    }
  }, [open]);

  // Outside click + Escape. Listeners live on document because the panel is
  // portaled outside the trigger wrapper.
  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: Event) => {
      if (!closeOnOutsideClick) return;
      const target = event.target as Node | null;
      if (
        target &&
        (wrapRef.current?.contains(target) ||
          panelRef.current?.contains(target))
      ) {
        return;
      }
      // pointerdown and mousedown both fire for one press; close once.
      const now = Date.now();
      if (
        lastOutsideRef.current.target === event.target &&
        now - lastOutsideRef.current.time < 500
      ) {
        return;
      }
      lastOutsideRef.current = { target: event.target, time: now };
      // Return focus only when it was inside the panel; if the user pressed
      // another focusable element, that element should receive focus.
      const focusInside = panelRef.current?.contains(document.activeElement);
      close(Boolean(focusInside));
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        event.preventDefault();
        close(true);
      }
    };

    document.addEventListener('pointerdown', handlePointer, true);
    document.addEventListener('mousedown', handlePointer, true);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointer, true);
      document.removeEventListener('mousedown', handlePointer, true);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, close, closeOnOutsideClick, closeOnEscape]);

  const child = Children.only(children);
  const trigger = isValidElement(child)
    ? (child as ReactElement<TriggerProps>)
    : null;

  // Lives on the wrapper: the trigger's own onClick runs first while the
  // event bubbles, and preventDefault() there cancels the toggle. The DOM
  // containment check ignores clicks from the portaled panel, which bubbles
  // through the React tree but is not inside the wrapper element.
  const handleTriggerClick = (event: MouseEvent) => {
    if (event.defaultPrevented) return;
    if (!wrapRef.current?.contains(event.target as Node)) return;
    if (open) {
      close(false);
    } else {
      returnFocusRef.current = false;
      setOpen(true);
    }
  };

  const actualPlacement = position?.placement ?? placement;
  const arrowStyle =
    position === null
      ? undefined
      : actualPlacement === 'top' || actualPlacement === 'bottom'
        ? { left: position.arrowOffset }
        : { top: position.arrowOffset };

  const panel = open ? (
    <div
      ref={panelRef}
      id={panelId}
      role="dialog"
      aria-modal={false}
      aria-label={title ? undefined : ariaLabel}
      aria-labelledby={title ? titleId : undefined}
      tabIndex={-1}
      data-placement={actualPlacement}
      data-align={align}
      data-theme={portalTheme.theme}
      className={cn(
        'lk-popover-panel',
        'lk-theme',
        `lk-popover-panel--${actualPlacement}`,
        className
      )}
      style={{
        ...portalTheme.style,
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        visibility: position ? undefined : 'hidden',
      }}
    >
      {title && (
        <div id={titleId} className="lk-popover-title">
          {title}
        </div>
      )}
      <div className="lk-popover-body">{content}</div>
      <span
        className={cn('lk-popover-arrow', `lk-popover-arrow--${actualPlacement}`)}
        data-placement={actualPlacement}
        style={arrowStyle}
        aria-hidden="true"
      />
    </div>
  ) : null;

  return (
    <span
      ref={wrapRef}
      className={cn('lk-popover-wrap', containerClassName)}
      onClick={handleTriggerClick}
    >
      {trigger ? (
        cloneElement(trigger, {
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          'aria-controls': open ? panelId : undefined,
        })
      ) : (
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
        >
          {children}
        </button>
      )}
      {panel &&
        (typeof document === 'undefined'
          ? panel
          : createPortal(panel, document.body))}
    </span>
  );
}
