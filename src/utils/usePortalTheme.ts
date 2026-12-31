'use client';

import {
  useLayoutEffect,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';

/**
 * Theme snapshot carried across a body portal.
 *
 * Portaled content (Modal, Drawer, DropdownMenu, Popover) leaves the DOM
 * subtree it was declared in, so a local `.lk-theme` / `LkTheme` section's
 * accent color and `data-theme` canvas would be lost and the panel would
 * fall back to the page theme. This hook reads the effective theme from
 * the anchor element (the trigger wrapper, or a hidden marker rendered in
 * place) so the caller can re-declare it on the portaled root:
 *
 * ```tsx
 * const portalTheme = usePortalTheme(wrapRef, open);
 * <div className="lk-theme" data-theme={portalTheme.theme} style={portalTheme.style} />
 * ```
 *
 * The `lk-theme` class matters: derived line/text tokens are declared on
 * `:root, .lk-theme, [data-theme]`, so re-declaring `--lk-accent-rgb` on
 * the portal root only recomputes them when the root is a theme scope.
 *
 * While open, ancestor `data-theme` / `style` / `class` changes are
 * observed so toggling the section theme (or a color picker inside the
 * dialog) keeps the portaled content in sync.
 */

export interface PortalTheme {
  /** Nearest ancestor `data-theme` value, if any. */
  theme?: string;
  /** Accent/canvas custom properties effective at the anchor. */
  style: CSSProperties;
}

const THEME_VARS = [
  '--lk-accent-rgb',
  '--lk-red-rgb',
  '--lk-bg',
  '--lk-overlay',
] as const;

const EMPTY_THEME: PortalTheme = { style: {} };

function sameTheme(a: PortalTheme, b: PortalTheme): boolean {
  if (a.theme !== b.theme) return false;
  const aStyle = a.style as Record<string, string | undefined>;
  const bStyle = b.style as Record<string, string | undefined>;
  return THEME_VARS.every((name) => aStyle[name] === bStyle[name]);
}

function captureTheme(anchor: HTMLElement): PortalTheme {
  const style: Record<string, string> = {};

  // Effective values at the anchor: computed style resolves stylesheet
  // rules and inheritance. jsdom does not resolve custom-property
  // inheritance, so fall back to the nearest inline declaration.
  const computed =
    typeof window !== 'undefined' && window.getComputedStyle
      ? window.getComputedStyle(anchor)
      : null;

  for (const name of THEME_VARS) {
    let value = computed?.getPropertyValue(name).trim() ?? '';
    if (!value) {
      let node: HTMLElement | null = anchor;
      while (node && !value) {
        value = node.style.getPropertyValue(name).trim();
        node = node.parentElement;
      }
    }
    if (value) style[name] = value;
  }

  const theme =
    anchor.closest('[data-theme]')?.getAttribute('data-theme') ?? undefined;

  return { theme, style: style as CSSProperties };
}

export function usePortalTheme(
  anchorRef: RefObject<HTMLElement | null>,
  open: boolean
): PortalTheme {
  const [portalTheme, setPortalTheme] = useState<PortalTheme>(EMPTY_THEME);

  // Layout effect: capture before paint so the panel never flashes in the
  // page theme first.
  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!open || !anchor) return;

    const update = () => {
      const next = captureTheme(anchor);
      setPortalTheme((prev) => (sameTheme(prev, next) ? prev : next));
    };
    update();

    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(update);
    let node: HTMLElement | null = anchor;
    while (node) {
      observer.observe(node, {
        attributes: true,
        attributeFilter: ['data-theme', 'style', 'class'],
      });
      node = node.parentElement;
    }
    return () => observer.disconnect();
  }, [anchorRef, open]);

  return portalTheme;
}
