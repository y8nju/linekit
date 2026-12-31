'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type ToastVariant = 'default' | 'strong' | 'dashed' | 'soft' | 'double';
export type ToastPosition =
  | 'bottom-center'
  | 'bottom-right'
  | 'top-center'
  | 'top-right';

export interface ToastProps {
  message: ReactNode;
  title?: ReactNode;
  variant?: ToastVariant;
  action?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
  /**
   * Whether this toast announces itself via role/aria-live. ToastProvider
   * renders persistent live regions and passes false; standalone Toast
   * usage keeps the default true.
   */
  live?: boolean;
}

export function Toast({
  message,
  title,
  variant = 'default',
  action,
  onClose,
  closeLabel = '알림 닫기',
  className,
  live = true,
}: ToastProps) {
  const isUrgent = variant === 'double' || variant === 'strong';

  return (
    <div
      role={live ? (isUrgent ? 'alert' : 'status') : undefined}
      aria-live={live ? (isUrgent ? 'assertive' : 'polite') : undefined}
      aria-atomic={live ? 'true' : undefined}
      className={cn('lk-toast', `lk-toast--${variant}`, className)}
    >
      <div className="lk-toast-content">
        {title && <div className="lk-toast-title">{title}</div>}
        <div>{message}</div>
      </div>
      {action}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="lk-toast-close"
          aria-label={closeLabel}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}

export interface ToastOptions {
  message: ReactNode;
  title?: ReactNode;
  variant?: ToastVariant;
  /** Duration in milliseconds before auto-dismiss. Set 0 to persist. Default: 3200.
   *  The timer pauses while the toast is hovered or focused. */
  duration?: number;
  action?: ReactNode;
  /** Accessible name for this toast's close button. Overrides the provider. */
  closeLabel?: string;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  toasts: readonly ToastItem[];
  toast: (options: ToastOptions | string) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  defaultDuration?: number;
  maxToasts?: number;
  /** Default accessible name for toast close buttons. Default: '알림 닫기'. */
  closeLabel?: string;
}

interface TimerEntry {
  timer: ReturnType<typeof setTimeout> | null;
  startedAt: number;
  remaining: number;
  /** Active pause sources ('hover' | 'focus'); timer runs only when empty. */
  pausedBy: Set<string>;
}

function toPlainText(node: ReactNode): string {
  return typeof node === 'string' || typeof node === 'number'
    ? String(node)
    : '';
}

export function ToastProvider({
  children,
  position = 'bottom-center',
  defaultDuration = 3200,
  maxToasts = 4,
  closeLabel = '알림 닫기',
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, TimerEntry>>(new Map());
  const seqRef = useRef(0);

  const stopTimer = useCallback((id: string) => {
    const entry = timersRef.current.get(id);
    if (entry?.timer) {
      clearTimeout(entry.timer);
      entry.timer = null;
    }
    timersRef.current.delete(id);
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      stopTimer(id);
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [stopTimer]
  );

  const clear = useCallback(() => {
    timersRef.current.forEach((entry) => {
      if (entry.timer) clearTimeout(entry.timer);
    });
    timersRef.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((entry) => {
        if (entry.timer) clearTimeout(entry.timer);
      });
      timers.clear();
    };
  }, []);

  const startTimer = useCallback(
    (id: string, entry: TimerEntry) => {
      entry.startedAt = Date.now();
      entry.timer = setTimeout(() => dismiss(id), entry.remaining);
    },
    [dismiss]
  );

  const pauseTimer = useCallback((id: string, source: string) => {
    const entry = timersRef.current.get(id);
    if (!entry || entry.pausedBy.has(source)) return;
    entry.pausedBy.add(source);
    if (entry.timer) {
      clearTimeout(entry.timer);
      entry.timer = null;
      entry.remaining = Math.max(
        0,
        entry.remaining - (Date.now() - entry.startedAt)
      );
    }
  }, []);

  const resumeTimer = useCallback(
    (id: string, source: string) => {
      const entry = timersRef.current.get(id);
      if (!entry) return;
      entry.pausedBy.delete(source);
      if (entry.pausedBy.size === 0 && !entry.timer) {
        startTimer(id, entry);
      }
    },
    [startTimer]
  );

  const toast = useCallback(
    (input: ToastOptions | string): string => {
      const options: ToastOptions =
        typeof input === 'string' ? { message: input } : input;
      const id = `lk-toast-${++seqRef.current}`;
      const duration = options.duration ?? defaultDuration;

      setToasts((prev) => {
        const next = [...prev, { ...options, id }];
        if (next.length <= maxToasts) return next;
        const removed = next.slice(0, next.length - maxToasts);
        removed.forEach((item) => stopTimer(item.id));
        return next.slice(next.length - maxToasts);
      });

      if (duration > 0) {
        const entry: TimerEntry = {
          timer: null,
          startedAt: Date.now(),
          remaining: duration,
          pausedBy: new Set(),
        };
        timersRef.current.set(id, entry);
        startTimer(id, entry);
      }

      return id;
    },
    [defaultDuration, maxToasts, startTimer, stopTimer]
  );

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, toast, dismiss, clear }),
    [toasts, toast, dismiss, clear]
  );

  // Persistent live regions: they exist before any toast arrives, so screen
  // readers reliably announce text inserted into them. Urgent variants
  // (strong/double) go to the assertive region, the rest to polite.
  const latestPolite = [...toasts]
    .reverse()
    .find((item) => item.variant !== 'strong' && item.variant !== 'double');
  const latestAssertive = [...toasts]
    .reverse()
    .find((item) => item.variant === 'strong' || item.variant === 'double');
  const politeText = latestPolite
    ? [toPlainText(latestPolite.title), toPlainText(latestPolite.message)]
        .filter(Boolean)
        .join(' ')
    : '';
  const assertiveText = latestAssertive
    ? [toPlainText(latestAssertive.title), toPlainText(latestAssertive.message)]
        .filter(Boolean)
        .join(' ')
    : '';

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className={cn('lk-toast-viewport', `lk-toast-viewport--${position}`)}
      >
        <div className="lk-sr-only" role="status" aria-live="polite" aria-atomic="true">
          {politeText}
        </div>
        <div className="lk-sr-only" role="alert" aria-live="assertive" aria-atomic="true">
          {assertiveText}
        </div>
        {toasts.map((item) => (
          <div
            key={item.id}
            onMouseEnter={() => pauseTimer(item.id, 'hover')}
            onMouseLeave={() => resumeTimer(item.id, 'hover')}
            onFocus={() => pauseTimer(item.id, 'focus')}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                resumeTimer(item.id, 'focus');
              }
            }}
          >
            <Toast
              title={item.title}
              message={item.message}
              variant={item.variant}
              action={item.action}
              closeLabel={item.closeLabel ?? closeLabel}
              live={false}
              onClose={() => dismiss(item.id)}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return ctx;
}
