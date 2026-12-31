import {
  Fragment,
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type KbdVariant = 'default' | 'dashed' | 'soft';
export type KbdSize = 'sm' | 'md';

export interface KbdProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Key combination, one <kbd> per entry, joined by `separator`:
   * keys={['⌘', 'K']} renders ⌘ + K. Takes precedence over `children`.
   */
  keys?: ReactNode[];
  /** Separator between keys. Default: '+'. Pass null to hide it. */
  separator?: ReactNode | null;
  /** Line style of each key cap. Default: 'default'. */
  variant?: KbdVariant;
  size?: KbdSize;
}

/**
 * Keyboard key as a sharp square cap: mono type inside a line frame whose
 * bottom edge is drawn heavier, like a key's front face. A single key goes
 * in `children`; a combination goes in `keys`.
 */
export const Kbd = forwardRef<HTMLSpanElement, KbdProps>(function Kbd(
  { keys, separator = '+', variant = 'default', size = 'md', className, children, ...rest },
  ref
) {
  const caps: ReactNode[] =
    keys !== undefined && keys.length > 0 ? keys : [children];

  return (
    <span
      ref={ref}
      className={cn('lk-kbd-group', `lk-kbd-group--${size}`, className)}
      {...rest}
    >
      {caps.map((cap, index) => (
        <Fragment key={index}>
          {index > 0 && separator !== null && (
            <span className="lk-kbd-separator" aria-hidden="true">
              {separator}
            </span>
          )}
          <kbd className={cn('lk-kbd', `lk-kbd--${variant}`, `lk-kbd--${size}`)}>
            {cap}
          </kbd>
        </Fragment>
      ))}
    </span>
  );
});
