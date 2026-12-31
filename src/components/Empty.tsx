import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn.js';

export type EmptyVariant = 'default' | 'dashed';
export type EmptySize = 'sm' | 'md' | 'lg';

export interface EmptyProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Icon slot above the title. Defaults to a dashed square frame with an
   * inner square; pass null to hide the icon entirely. Decorative.
   */
  icon?: ReactNode | null;
  /**
   * Heading line. Defaults to '표시할 항목이 없습니다.'; pass null to
   * render no title (e.g. when only a description is wanted).
   */
  title?: ReactNode | null;
  /** Supporting text under the title. `children` is used when omitted. */
  description?: ReactNode;
  /** Action slot under the description, e.g. a Button. */
  action?: ReactNode;
  /** Frame line style. Default: 'default'. */
  variant?: EmptyVariant;
  /** Padding and type scale. Default: 'md'. */
  size?: EmptySize;
}

/**
 * Empty state as an outlined frame: a dashed square placeholder, a title,
 * an optional description and an action slot. Purely presentational — put
 * it inside a region or live area in the host app if it must announce.
 */
export const Empty = forwardRef<HTMLDivElement, EmptyProps>(function Empty(
  {
    icon,
    title = '표시할 항목이 없습니다.',
    description,
    action,
    variant = 'default',
    size = 'md',
    className,
    children,
    ...rest
  },
  ref
) {
  const body = description ?? children;

  return (
    <div
      ref={ref}
      className={cn('lk-empty', `lk-empty--${variant}`, `lk-empty--${size}`, className)}
      {...rest}
    >
      {icon !== null && (
        <span className="lk-empty-icon" aria-hidden="true">
          {icon ?? <span className="lk-empty-icon-frame" />}
        </span>
      )}
      {title !== null && title !== undefined && title !== '' && (
        <p className="lk-empty-title">{title}</p>
      )}
      {body !== undefined && body !== null && body !== '' && (
        <p className="lk-empty-description">{body}</p>
      )}
      {action !== undefined && action !== null && (
        <div className="lk-empty-action">{action}</div>
      )}
    </div>
  );
});
