'use client';

import { useContext, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import {
  DialogDepthContext,
  useDialogA11y,
} from '../utils/useDialogA11y.js';
import { usePortalTheme } from '../utils/usePortalTheme.js';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** Edge the panel is anchored to. Default: 'right'. */
  side?: DrawerSide;
  /** Panel width (left/right) or height (top/bottom). Default: 'md'. */
  size?: DrawerSize;
  title?: ReactNode;
  /** Accessible name for the dialog when no title is rendered. */
  'aria-label'?: string;
  description?: ReactNode;
  footer?: ReactNode;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  /** Disables closing via overlay, Escape key, and close button. */
  disableClose?: boolean;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Edge-anchored panel dialog. Same accessibility contract as Modal:
 * portaled to document.body, focus trap, Escape to close, body scroll
 * lock, and focus restoration via useDialogA11y.
 */
export function Drawer({
  open,
  onClose,
  side = 'right',
  size = 'md',
  title,
  description,
  footer,
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  disableClose = false,
  closeLabel = '닫기',
  'aria-label': ariaLabel,
  className,
  children,
}: DrawerProps) {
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

  const hasHeader = Boolean(title || description || showCloseButton);

  const drawer = (
    <div
      className="lk-drawer-overlay lk-theme"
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
        className={cn(
          'lk-drawer-panel',
          `lk-drawer-panel--${side}`,
          `lk-drawer-panel--${size}`,
          className
        )}
      >
        {hasHeader && (
          <div className="lk-drawer-header">
            <div>
              {title && (
                <h2 id={titleId} className="lk-drawer-title">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} className="lk-drawer-description">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                disabled={disableClose}
                onClick={onClose}
                className="lk-drawer-close"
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
          <div className="lk-drawer-body">{children}</div>
        )}

        {footer !== undefined && (
          <div className="lk-drawer-footer">{footer}</div>
        )}
      </div>
    </div>
  );

  // Portal to <body> so transformed/filtered ancestors cannot break the
  // fixed overlay positioning. The depth provider wraps the portal so a
  // dialog declared inside this one stacks above it (Escape closes only
  // the topmost dialog).
  return (
    <DialogDepthContext.Provider value={depth + 1}>
      <span ref={markerRef} hidden aria-hidden="true" />
      {typeof document === 'undefined'
        ? drawer
        : createPortal(drawer, document.body)}
    </DialogDepthContext.Provider>
  );
}
