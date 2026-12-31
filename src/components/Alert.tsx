import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type AlertVariant = 'default' | 'strong' | 'dashed' | 'soft' | 'double';
export type AlertRole = 'alert' | 'status' | 'note';

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
  variant?: AlertVariant;
  /** Heading line, rendered in the mono uppercase label style. */
  title?: ReactNode;
  /** Body text. `children` is used when this is omitted. */
  description?: ReactNode;
  /** Leading slot, e.g. a line icon. Decorative; hidden from AT. */
  icon?: ReactNode;
  /** Shows a close button; the alert hides itself and calls onClose. */
  dismissible?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  /**
   * Live-region semantics. Defaults to 'alert' for the urgent line styles
   * (strong/double) and 'status' otherwise; pass 'note' for a static
   * annotation that should not announce itself.
   */
  role?: AlertRole;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    variant = 'default',
    title,
    description,
    icon,
    dismissible = false,
    onClose,
    closeLabel = '알림 닫기',
    role,
    className,
    children,
    ...rest
  },
  ref
) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const isUrgent = variant === 'double' || variant === 'strong';
  const resolvedRole = role ?? (isUrgent ? 'alert' : 'status');
  const body = description ?? children;

  return (
    <div
      ref={ref}
      role={resolvedRole}
      aria-live={
        resolvedRole === 'note'
          ? undefined
          : resolvedRole === 'alert'
            ? 'assertive'
            : 'polite'
      }
      aria-atomic={resolvedRole === 'note' ? undefined : 'true'}
      className={cn('lk-alert', `lk-alert--${variant}`, className)}
      {...rest}
    >
      {icon !== undefined && (
        <span className="lk-alert-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="lk-alert-content">
        {title && <div className="lk-alert-title">{title}</div>}
        {body && <div className="lk-alert-description">{body}</div>}
      </div>
      {dismissible && (
        <button
          type="button"
          className="lk-alert-close"
          aria-label={closeLabel}
          onClick={() => {
            setDismissed(true);
            onClose?.();
          }}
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
});
