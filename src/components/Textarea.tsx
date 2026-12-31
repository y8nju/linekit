'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ChangeEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn.js';

export type TextareaSize = 'sm' | 'md' | 'lg';
export type TextareaVariant = 'default' | 'underline' | 'dashed';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  size?: TextareaSize;
  variant?: TextareaVariant;
  /** Grow with content (height follows scrollHeight, capped by maxRows). */
  autoResize?: boolean;
  /** Row cap applied when autoResize is on. Default: 10. */
  maxRows?: number;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      helperText,
      error,
      size = 'md',
      variant = 'default',
      autoResize = false,
      maxRows = 10,
      rows = 4,
      className,
      containerClassName,
      style,
      value,
      defaultValue,
      onChange,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...rest
    },
    forwardedRef
  ) {
    const autoId = useId();
    const textareaId = id ?? autoId;
    const helperId = helperText ? `${textareaId}-helper` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy =
      [ariaDescribedBy, errorId, helperId].filter(Boolean).join(' ') ||
      undefined;
    const isInvalid =
      Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

    const innerRef = useRef<HTMLTextAreaElement | null>(null);
    const setRef = useCallback(
      (node: HTMLTextAreaElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    const resize = useCallback(() => {
      const node = innerRef.current;
      if (!node || !autoResize) return;
      node.style.height = 'auto';
      const lineHeight =
        parseFloat(getComputedStyle(node).lineHeight) || 20;
      const paddingY =
        parseFloat(getComputedStyle(node).paddingTop) +
        parseFloat(getComputedStyle(node).paddingBottom);
      const maxHeight = lineHeight * maxRows + paddingY;
      node.style.height = `${Math.min(node.scrollHeight, maxHeight)}px`;
      node.style.overflowY =
        node.scrollHeight > maxHeight ? 'auto' : 'hidden';
    }, [autoResize, maxRows]);

    useEffect(() => {
      resize();
    }, [resize, value, defaultValue]);

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(e);
      resize();
    };

    const textareaNode = (
      <textarea
        ref={setRef}
        id={textareaId}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        style={style}
        className={cn(
          'lk-textarea',
          `lk-textarea--${size}`,
          variant !== 'default' && `lk-textarea--${variant}`,
          autoResize && 'lk-textarea--auto-resize',
          isInvalid && 'lk-textarea--invalid',
          className
        )}
        {...rest}
      />
    );

    if (!label && !helperText && !error) {
      return containerClassName ? (
        <div className={cn('lk-field', containerClassName)}>
          {textareaNode}
        </div>
      ) : (
        textareaNode
      );
    }

    return (
      <div className={cn('lk-field', containerClassName)}>
        {label && (
          <label htmlFor={textareaId} className="lk-field-label">
            {label}
          </label>
        )}
        {textareaNode}
        {error && (
          <p id={errorId} role="alert" className="lk-field-error">
            {error}
          </p>
        )}
        {helperText && (
          <p id={helperId} className="lk-field-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
