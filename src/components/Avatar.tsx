import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type AvatarVariant = 'default' | 'dashed' | 'double' | 'soft';
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away';

const STATUS_LABELS: Record<AvatarStatus, string> = {
  online: '온라인',
  offline: '오프라인',
  busy: '바쁨',
  away: '자리 비움',
};

/**
 * Derive initials from a display name: the first letter of the first word
 * plus the first letter of the last word, uppercased ("Ada Lovelace" → "AL").
 * A single-word name yields its first letter only ("최윤주" → "최").
 */
function initialsFromName(name: string): string | undefined {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0];
  if (!first) return undefined;
  const firstLetter = Array.from(first)[0];
  if (!firstLetter) return undefined;
  if (words.length === 1) return firstLetter.toUpperCase();
  const lastLetter = Array.from(words[words.length - 1] ?? '')[0];
  return `${firstLetter}${lastLetter ?? ''}`.toUpperCase();
}

export interface AvatarProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'role'> {
  /** Display name; initials are derived from it and it names the avatar. */
  name?: string;
  /** Explicit initials, overriding the ones derived from `name`. */
  initials?: string;
  /**
   * Icon slot, rendered instead of initials. `children` takes precedence
   * over `icon` when both are given. Decorative; hidden from AT.
   */
  icon?: ReactNode;
  /** Named size, or a pixel number for width/height. Default: 'md'. */
  size?: AvatarSize | number;
  /** Line style of the square frame. Default: 'default'. */
  variant?: AvatarVariant;
  /**
   * Presence shown as a small square marker on the corner, told apart by
   * line style only: online = inner square, busy = double, away = dotted,
   * offline = dashed. Announced as part of the accessible name.
   */
  status?: AvatarStatus;
  /** Localized status text. Defaults to the Korean label for `status`. */
  statusLabel?: string;
  /**
   * Accessible name, like an image's alt text. Takes precedence over
   * `aria-label` and `name`. Pass an empty string for a purely decorative
   * avatar (aria-hidden, no role).
   */
  alt?: string;
  'aria-label'?: string;
}

/**
 * A person as line work, never a photo: a sharp square frame holding
 * initials (derived from `name`, or given via `initials`) or an icon slot.
 * With an accessible name it exposes role="img"; without one it is
 * decorative and hidden from assistive technology.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    name,
    initials,
    icon,
    size = 'md',
    variant = 'default',
    status,
    statusLabel,
    alt,
    'aria-label': ariaLabelAttr,
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  const isNumericSize = typeof size === 'number';
  const resolvedStatusLabel = status
    ? (statusLabel ?? STATUS_LABELS[status])
    : undefined;

  const baseLabel = alt ?? ariaLabelAttr ?? name;
  const isDecorative = baseLabel === '' || baseLabel === undefined;
  const accessibleName = isDecorative
    ? undefined
    : resolvedStatusLabel
      ? `${baseLabel}, ${resolvedStatusLabel}`
      : baseLabel;

  const face = children ?? icon ?? initials ?? (name ? initialsFromName(name) : undefined);

  return (
    <span
      ref={ref}
      role={isDecorative ? undefined : 'img'}
      aria-label={accessibleName}
      aria-hidden={isDecorative || undefined}
      className={cn(
        'lk-avatar',
        `lk-avatar--${variant}`,
        !isNumericSize && `lk-avatar--${size}`,
        className
      )}
      style={
        isNumericSize
          ? {
              width: size,
              height: size,
              fontSize: Math.max(10, Math.round(size * 0.38)),
              ...style,
            }
          : style
      }
      {...rest}
    >
      <span className="lk-avatar-face" aria-hidden="true">
        {face ?? <span className="lk-avatar-fallback" />}
      </span>
      {status && (
        <span
          aria-hidden="true"
          className={cn('lk-avatar-status', `lk-avatar-status--${status}`)}
          style={
            isNumericSize
              ? {
                  width: Math.max(7, Math.round(size * 0.28)),
                  height: Math.max(7, Math.round(size * 0.28)),
                }
              : undefined
          }
        />
      )}
    </span>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Size propagated to child avatars that do not set their own. */
  size?: AvatarSize | number;
  /** Variant propagated to child avatars that do not set their own. */
  variant?: AvatarVariant;
  /**
   * Maximum number of avatars shown; the rest collapse into a dashed
   * "+N" overflow avatar. Omit to show every child.
   */
  max?: number;
  /**
   * Accessible name for the "+N" overflow avatar, as a string or a
   * function of the hidden count. Default: `${count}명 더 있음`.
   */
  overflowLabel?: string | ((overflow: number) => string);
}

/**
 * Overlapping row of avatars. Children are cloned with the group's
 * size/variant (only where the child left them unset) and a descending
 * z-index so earlier avatars sit on top of later ones.
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  function AvatarGroup(
    { size, variant, max, overflowLabel, className, style, children, ...rest },
    ref
  ) {
    const items = Children.toArray(children);
    const limit =
      max === undefined ? items.length : Math.max(0, Math.floor(max));
    const visible = items.slice(0, limit);
    const overflow = items.length - visible.length;
    const isNumericSize = typeof size === 'number';

    const overflowName =
      typeof overflowLabel === 'function'
        ? overflowLabel(overflow)
        : (overflowLabel ?? `${overflow}명 더 있음`);

    return (
      <div
        ref={ref}
        role="group"
        className={cn(
          'lk-avatar-group',
          size !== undefined && !isNumericSize && `lk-avatar-group--${size}`,
          className
        )}
        style={
          isNumericSize
            ? ({
                '--lk-avatar-overlap': `${-Math.round(size / 4)}px`,
                ...style,
              } as CSSProperties)
            : style
        }
        {...rest}
      >
        {visible.map((child, index) => {
          if (!isValidElement(child)) return child;
          const element = child as ReactElement<AvatarProps>;
          return cloneElement(element, {
            size: element.props.size ?? size,
            variant: element.props.variant ?? variant,
            style: { zIndex: visible.length - index, ...element.props.style },
          });
        })}
        {overflow > 0 && (
          <Avatar
            initials={`+${overflow}`}
            alt={overflowName}
            size={size}
            variant="dashed"
            style={{ zIndex: 0 }}
          />
        )}
      </div>
    );
  }
);
