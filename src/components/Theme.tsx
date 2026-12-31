'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';
import { accentStyle } from '../utils/accent.js';

export type LkThemeMode = 'light' | 'dark';

export interface LkThemeProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Custom accent (ink) color for everything inside: hex (`#2563eb`),
   * `rgb(37, 99, 235)`, or raw channels (`37, 99, 235`). Sets
   * `--lk-accent-rgb`, so every line/text token derives from this color
   * instead of the default red. Omit (or pass an unparseable value) to
   * keep the theme's default red.
   */
  accent?: string;
  /**
   * Canvas mode for this container, independent of the page theme:
   * `dark` paints the near-black canvas (and brightens the default red),
   * `light` forces the white canvas inside a dark page.
   */
  theme?: LkThemeMode;
}

/**
 * Themed container that scopes a custom accent color and/or canvas mode to
 * its subtree. Wrap the whole app to recolor linekit globally, or a single
 * section for a local tone:
 *
 * ```tsx
 * <LkTheme accent="#2563eb">
 *   <App />
 * </LkTheme>
 * ```
 *
 * Equivalent to `<div className="lk-theme" style={accentStyle(accent)}>`.
 * Pick an accent that keeps WCAG AA contrast (4.5:1) against the canvas —
 * on the dark canvas that usually means a brighter variant of the color.
 */
export const LkTheme = forwardRef<HTMLDivElement, LkThemeProps>(
  function LkTheme({ accent, theme, className, style, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={cn('lk-theme', className)}
        data-theme={theme}
        style={{ ...(accent ? accentStyle(accent) : null), ...style }}
        {...rest}
      />
    );
  }
);
