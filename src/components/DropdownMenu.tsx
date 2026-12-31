'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../utils/cn.js';
import { usePortalTheme } from '../utils/usePortalTheme.js';

export type DropdownMenuPlacement =
  | 'bottom-start'
  | 'bottom-end'
  | 'top-start'
  | 'top-end';

export interface DropdownMenuItem {
  /** Stable key. Falls back to the item index. */
  id?: string;
  /** Item content. Not required for separators. */
  label?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  /** Shortcut hint shown at the trailing edge (decorative, aria-hidden). */
  shortcut?: string;
  /** Render a separator line instead of a menu item. */
  separator?: boolean;
  /**
   * Plain-text form of the label for typeahead matching.
   * Defaults to the label itself when it is a string.
   */
  textValue?: string;
}

export interface DropdownMenuProps {
  /**
   * Trigger element (usually a Button). Receives aria-haspopup,
   * aria-expanded, aria-controls and an id. May also be passed as
   * children; `trigger` wins when both are given. A non-element trigger
   * is wrapped in a plain <button>.
   */
  trigger?: ReactNode;
  children?: ReactNode;
  items: DropdownMenuItem[];
  /** Controlled open state. Omit for uncontrolled behavior. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement; flips vertically when space runs out. Default: 'bottom-start'. */
  placement?: DropdownMenuPlacement;
  /** Gap between trigger and menu in px. Default: 4. */
  offset?: number;
  /** Disables the trigger and prevents opening. */
  disabled?: boolean;
  /** Accessible name for the menu. Defaults to the trigger via aria-labelledby. */
  menuLabel?: string;
  /** Close the menu after an item is selected. Default: true. */
  closeOnSelect?: boolean;
  /** Extra class for the menu panel. */
  className?: string;
}

type TriggerProps = {
  id?: string;
  disabled?: boolean;
  'aria-haspopup'?: string;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
};

interface MenuPosition {
  top: number;
  left: number;
  minWidth: number;
}

const VIEWPORT_MARGIN = 8;
const TYPEAHEAD_RESET_MS = 500;

function itemText(item: DropdownMenuItem): string {
  if (item.textValue) return item.textValue;
  return typeof item.label === 'string' ? item.label : '';
}

/**
 * Menu button with a portaled, fixed-position menu anchored to the
 * trigger. Flips/clamps at viewport edges and repositions on scroll and
 * resize. Full keyboard support: ArrowUp/Down, Home/End, Enter/Space,
 * Escape (returns focus to the trigger), Tab (closes), and typeahead.
 */
export function DropdownMenu({
  trigger,
  children,
  items,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom-start',
  offset = 4,
  disabled = false,
  menuLabel,
  closeOnSelect = true,
  className,
}: DropdownMenuProps) {
  const menuId = useId();
  const generatedTriggerId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = !disabled && (openProp ?? uncontrolledOpen);

  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  // The menu portals to <body>; carry the trigger section's LkTheme
  // accent / data-theme across so it does not fall back to the page theme.
  const portalTheme = usePortalTheme(wrapRef, open);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  // Which item to focus once the menu mounts: set by the opening gesture
  // so a controlled/defaultOpen menu does not steal focus on mount.
  const pendingFocusRef = useRef<'first' | 'last' | null>(null);
  const typeaheadRef = useRef<{ buffer: string; timer: ReturnType<typeof setTimeout> | null }>({
    buffer: '',
    timer: null,
  });

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange]
  );

  const enabledIndexes = items
    .map((item, index) => (!item.separator && !item.disabled ? index : -1))
    .filter((index) => index >= 0);

  const focusTrigger = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const focusable = wrap.querySelector<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    (focusable ?? wrap).focus();
  }, []);

  const closeMenu = useCallback(
    (returnFocus: boolean) => {
      pendingFocusRef.current = null;
      setPosition(null);
      setActiveIndex(-1);
      setOpen(false);
      if (returnFocus) focusTrigger();
    },
    [focusTrigger, setOpen]
  );

  const openMenu = useCallback(
    (focus: 'first' | 'last') => {
      if (disabled) return;
      pendingFocusRef.current = focus;
      setOpen(true);
    },
    [disabled, setOpen]
  );

  const focusItem = useCallback((index: number) => {
    setActiveIndex(index);
    itemRefs.current[index]?.focus();
  }, []);

  // Measure and place the menu. Runs before paint on open and again on
  // scroll/resize while open. All sizes may be 0 (e.g. jsdom); the math
  // below stays finite and clamps into the viewport either way.
  const updatePosition = useCallback(() => {
    const wrap = wrapRef.current;
    const menu = menuRef.current;
    if (!wrap || !menu) return;
    const triggerRect = wrap.getBoundingClientRect();
    const menuWidth = menu.offsetWidth;
    const menuHeight = menu.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const spaceBelow = viewportHeight - triggerRect.bottom - offset;
    const spaceAbove = triggerRect.top - offset;
    let side: 'top' | 'bottom' = placement.startsWith('top') ? 'top' : 'bottom';
    if (side === 'bottom' && menuHeight > spaceBelow && spaceAbove > spaceBelow) {
      side = 'top';
    } else if (side === 'top' && menuHeight > spaceAbove && spaceBelow > spaceAbove) {
      side = 'bottom';
    }

    let top =
      side === 'bottom'
        ? triggerRect.bottom + offset
        : triggerRect.top - offset - menuHeight;
    top = Math.max(
      VIEWPORT_MARGIN,
      Math.min(top, viewportHeight - menuHeight - VIEWPORT_MARGIN)
    );

    let left = placement.endsWith('end')
      ? triggerRect.right - menuWidth
      : triggerRect.left;
    left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(left, viewportWidth - menuWidth - VIEWPORT_MARGIN)
    );

    setPosition({ top, left, minWidth: triggerRect.width });
  }, [offset, placement]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const pending = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (pending) {
      const target =
        pending === 'first'
          ? enabledIndexes[0]
          : enabledIndexes[enabledIndexes.length - 1];
      if (target !== undefined) focusItem(target);
    }
    // enabledIndexes/focusItem are derived from items; re-running on every
    // render would steal focus back, so this runs on open transitions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, updatePosition]);

  // Reposition (not close) on scroll/resize; close on outside pointer
  // down or when focus leaves trigger + menu entirely.
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (wrapRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      closeMenu(false);
    };
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (wrapRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      closeMenu(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    window.addEventListener('scroll', updatePosition, {
      capture: true,
      passive: true,
    });
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('scroll', updatePosition, { capture: true });
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, closeMenu, updatePosition]);

  useEffect(() => {
    const typeahead = typeaheadRef.current;
    return () => {
      if (typeahead.timer !== null) clearTimeout(typeahead.timer);
    };
  }, []);

  const moveActive = (delta: 1 | -1) => {
    if (enabledIndexes.length === 0) return;
    const currentPos = enabledIndexes.indexOf(activeIndex);
    const nextPos =
      currentPos === -1
        ? delta === 1
          ? 0
          : enabledIndexes.length - 1
        : (currentPos + delta + enabledIndexes.length) % enabledIndexes.length;
    const target = enabledIndexes[nextPos];
    if (target !== undefined) focusItem(target);
  };

  const handleTypeahead = (key: string) => {
    const typeahead = typeaheadRef.current;
    if (typeahead.timer !== null) clearTimeout(typeahead.timer);
    typeahead.buffer += key.toLowerCase();
    typeahead.timer = setTimeout(() => {
      typeahead.buffer = '';
      typeahead.timer = null;
    }, TYPEAHEAD_RESET_MS);

    const buffer = typeahead.buffer;
    // Repeating one character cycles through items starting with it.
    const repeated =
      buffer.length > 1 && [...buffer].every((char) => char === buffer[0]);
    const query = repeated ? buffer[0]! : buffer;
    const startPos = enabledIndexes.indexOf(activeIndex);
    for (let step = 1; step <= enabledIndexes.length; step += 1) {
      const index = enabledIndexes[(startPos + step) % enabledIndexes.length]!;
      const item = items[index]!;
      if (itemText(item).toLowerCase().startsWith(query)) {
        focusItem(index);
        return;
      }
    }
  };

  const selectItem = (item: DropdownMenuItem) => {
    if (item.disabled || item.separator) return;
    item.onSelect?.();
    if (closeOnSelect) closeMenu(true);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent) => {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu(event.key === 'ArrowDown' ? 'first' : 'last');
      } else {
        // Menu opened externally while focus stayed on the trigger.
        const target =
          event.key === 'ArrowDown'
            ? enabledIndexes[0]
            : enabledIndexes[enabledIndexes.length - 1];
        if (target !== undefined) focusItem(target);
      }
    }
    // Enter/Space toggle through the trigger's native click.
  };

  const handleMenuKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActive(-1);
        break;
      case 'Home': {
        event.preventDefault();
        const target = enabledIndexes[0];
        if (target !== undefined) focusItem(target);
        break;
      }
      case 'End': {
        event.preventDefault();
        const target = enabledIndexes[enabledIndexes.length - 1];
        if (target !== undefined) focusItem(target);
        break;
      }
      case 'Enter':
      case ' ': {
        // Items are <button>s, so Enter/Space would also fire click;
        // preventDefault stops the duplicate activation.
        event.preventDefault();
        const item = items[activeIndex];
        if (item) selectItem(item);
        break;
      }
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        closeMenu(true);
        break;
      case 'Tab':
        // Close and let the browser tab onward from the trigger.
        closeMenu(true);
        break;
      default:
        if (
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          handleTypeahead(event.key);
        }
        break;
    }
  };

  const triggerNode = trigger ?? children;
  const triggerElement = isValidElement(triggerNode)
    ? (Children.only(triggerNode) as ReactElement<TriggerProps>)
    : null;
  const triggerId = triggerElement?.props.id ?? generatedTriggerId;

  const renderedTrigger = triggerElement ? (
    cloneElement(triggerElement, {
      id: triggerId,
      ...(disabled ? { disabled: true } : null),
      'aria-haspopup': 'menu',
      'aria-expanded': open,
      'aria-controls': open ? menuId : undefined,
    })
  ) : (
    <button
      type="button"
      id={triggerId}
      disabled={disabled}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={open ? menuId : undefined}
    >
      {triggerNode}
    </button>
  );

  const menu = open ? (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={menuLabel}
      aria-labelledby={menuLabel ? undefined : triggerId}
      data-theme={portalTheme.theme}
      className={cn('lk-dropdown-menu', 'lk-theme', className)}
      style={{
        ...portalTheme.style,
        position: 'fixed',
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        minWidth: position?.minWidth,
        visibility: position ? undefined : 'hidden',
      }}
      onKeyDown={handleMenuKeyDown}
    >
      {items.map((item, index) =>
        item.separator ? (
          <div
            key={item.id ?? `separator-${index}`}
            role="separator"
            className="lk-dropdown-separator"
          />
        ) : (
          <button
            key={item.id ?? `item-${index}`}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            aria-disabled={item.disabled || undefined}
            tabIndex={index === activeIndex ? 0 : -1}
            className={cn(
              'lk-dropdown-item',
              item.disabled && 'lk-dropdown-item--disabled'
            )}
            onClick={() => selectItem(item)}
            onMouseEnter={() => {
              if (!item.disabled) focusItem(index);
            }}
            onFocus={() => setActiveIndex(index)}
          >
            <span>{item.label}</span>
            {item.shortcut && (
              <span className="lk-dropdown-shortcut" aria-hidden="true">
                {item.shortcut}
              </span>
            )}
          </button>
        )
      )}
    </div>
  ) : null;

  return (
    <span
      ref={wrapRef}
      className="lk-dropdown-wrap"
      onClick={(event) => {
        // The menu is portaled to <body> but still bubbles through the
        // React tree; only react to clicks physically inside the wrap.
        if (!wrapRef.current?.contains(event.target as Node)) return;
        if (disabled) return;
        if (open) closeMenu(false);
        else openMenu('first');
      }}
      onKeyDown={(event) => {
        if (!wrapRef.current?.contains(event.target as Node)) return;
        handleTriggerKeyDown(event);
      }}
    >
      {renderedTrigger}
      {menu &&
        (typeof document === 'undefined'
          ? menu
          : createPortal(menu, document.body))}
    </span>
  );
}
