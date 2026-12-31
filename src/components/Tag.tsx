'use client';

import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type TagVariant = 'default' | 'strong' | 'dashed' | 'soft' | 'double';
export type TagSize = 'sm' | 'md' | 'lg';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  size?: TagSize;
  /** Leading slot, e.g. a line icon. Decorative; hidden from AT. */
  icon?: ReactNode;
  /**
   * Shows a close button after the label. Defaults to true when `onClose`
   * is given, false otherwise.
   */
  closable?: boolean;
  /** Called when the close button is pressed. The tag does not hide itself. */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Accessible name of the close button. Defaults to
   * `${label} 태그 닫기` for string labels, otherwise '태그 닫기'.
   * Pass a localized string when the UI language is not Korean.
   */
  closeLabel?: string;
  /**
   * Makes the label a toggle button (aria-pressed) with a hollow square
   * marker that gains an inner square while checked. Defaults to true
   * when `checked`, `defaultChecked={true}` or `onCheckedChange` is given.
   */
  checkable?: boolean;
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state when uncontrolled. Default: false. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Disables the toggle and close buttons and fades the frame. */
  disabled?: boolean;
}

/**
 * An interactive label, distinct from the static Badge: it can carry a
 * close button and/or act as a checkable toggle. Checked state is drawn
 * with a heavier frame and an inner square in the marker — never a fill.
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    variant = 'default',
    size = 'md',
    icon,
    closable,
    onClose,
    closeLabel,
    checkable,
    checked,
    defaultChecked = false,
    onCheckedChange,
    disabled = false,
    className,
    children,
    ...rest
  },
  ref
) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const isCheckable =
    checkable ??
    (checked !== undefined ||
      defaultChecked ||
      onCheckedChange !== undefined);
  const isClosable = closable ?? onClose !== undefined;

  const resolvedCloseLabel =
    closeLabel ??
    (typeof children === 'string' && children.trim() !== ''
      ? `${children} 태그 닫기`
      : '태그 닫기');

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  const labelContent = (
    <>
      {isCheckable && <span className="lk-tag-marker" aria-hidden="true" />}
      {icon !== undefined && (
        <span className="lk-tag-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="lk-tag-text">{children}</span>
    </>
  );

  return (
    <span
      ref={ref}
      className={cn(
        'lk-tag',
        `lk-tag--${variant}`,
        `lk-tag--${size}`,
        isCheckable && 'lk-tag--checkable',
        isCheckable && isChecked && 'lk-tag--checked',
        disabled && 'lk-tag--disabled',
        className
      )}
      {...rest}
    >
      {isCheckable ? (
        <button
          type="button"
          className="lk-tag-label"
          aria-pressed={isChecked}
          disabled={disabled}
          onClick={toggle}
        >
          {labelContent}
        </button>
      ) : (
        <span className="lk-tag-label">{labelContent}</span>
      )}
      {isClosable && (
        <button
          type="button"
          className="lk-tag-close"
          aria-label={resolvedCloseLabel}
          disabled={disabled}
          onClick={(event) => {
            // Closing is not a tag click: keep it from reaching a
            // wrapper onClick (and from toggling a checkable tag).
            event.stopPropagation();
            onClose?.(event);
          }}
        >
          <svg
            width="11"
            height="11"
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
    </span>
  );
});
