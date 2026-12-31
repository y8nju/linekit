'use client';

import { useContext, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import {
  DialogDepthContext,
  useDialogA11y,
} from '../utils/useDialogA11y.js';
import { usePortalTheme } from '../utils/usePortalTheme.js';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  /** Accessible name for the dialog when no title is rendered. */
  'aria-label'?: string;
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
  'aria-label': ariaLabel,
  className,
  children,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const depth = useContext(DialogDepthContext);
  const dialogRef = useDialogA11y({
    isOpen: open,
    canClose: !disableClose,
    closeOnEscape,
    onClose,
    depth,
  });
  // Hidden marker left in place so the portaled overlay can inherit the
  // nearest LkTheme section's accent color and data-theme canvas.
  const markerRef = useRef<HTMLSpanElement | null>(null);
  const portalTheme = usePortalTheme(markerRef, open);

  if (!open) return null;

  const hasHeader = Boolean(title || eyebrow || description || showCloseButton);

  const dialog = (
    <div
      className="lk-modal-overlay lk-theme"
      data-theme={portalTheme.theme}
      style={portalTheme.style}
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
        aria-label={title ? undefined : ariaLabel}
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

  // Portal to <body> so transformed/filtered ancestors cannot break the
  // fixed overlay positioning. The depth provider wraps the portal so a
  // Modal declared inside this one stacks above it (Escape closes only
  // the topmost dialog).
  return (
    <DialogDepthContext.Provider value={depth + 1}>
      <span ref={markerRef} hidden aria-hidden="true" />
      {typeof document === 'undefined'
        ? dialog
        : createPortal(dialog, document.body)}
    </DialogDepthContext.Provider>
  );
}
