'use client';

import { useId, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';
import { useDialogA11y } from '../utils/useDialogA11y.js';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  /** Disables closing via overlay, Escape key, and close button. */
  disableClose?: boolean;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  footer,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  disableClose = false,
  closeLabel = '닫기',
  className,
  children,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useDialogA11y({
    isOpen: open,
    canClose: !disableClose,
    closeOnEscape,
    onClose,
  });

  if (!open) return null;

  const hasHeader = Boolean(title || eyebrow || description || showCloseButton);

  return (
    <div
      className="lk-modal-overlay"
      onClick={(e) => {
        if (
          e.target === e.currentTarget &&
          closeOnOverlayClick &&
          !disableClose
        ) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn('lk-modal-panel', `lk-modal-panel--${size}`, className)}
      >
        {hasHeader && (
          <div className="lk-modal-header">
            <div>
              {eyebrow && <div className="lk-modal-eyebrow">{eyebrow}</div>}
              {title && (
                <h2 id={titleId} className="lk-modal-title">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} className="lk-modal-description">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                disabled={disableClose}
                onClick={onClose}
                className="lk-modal-close"
                aria-label={closeLabel}
              >
                <svg
                  width="15"
                  height="15"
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
        )}

        {children !== undefined && (
          <div className="lk-modal-body">{children}</div>
        )}

        {footer !== undefined && (
          <div className="lk-modal-footer">{footer}</div>
        )}
      </div>
    </div>
  );
}
