'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type ElementType,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn.js';

export type AccordionVariant = 'default' | 'dashed' | 'double';
export type AccordionType = 'single' | 'multiple';
export type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;

interface AccordionBaseProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Line style of the item frames. Default: 'default'. */
  variant?: AccordionVariant;
  /** Disables every item. */
  disabled?: boolean;
  children: ReactNode;
}

interface AccordionSingleProps {
  /** Only one item open at a time. Default. */
  type?: 'single';
  /** Controlled open item value. `''` means nothing is open. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * Allow closing the open item by clicking it again (reporting `''`).
   * Default: false, so once opened one item always stays open.
   */
  collapsible?: boolean;
}

interface AccordionMultipleProps {
  /** Any number of items open at once; each toggles independently. */
  type: 'multiple';
  /** Controlled open item values. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  collapsible?: never;
}

export type AccordionProps = AccordionBaseProps &
  (AccordionSingleProps | AccordionMultipleProps);

interface AccordionContextValue {
  openValues: string[];
  toggle: (value: string) => void;
  disabled: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext(componentName: string): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error(`${componentName} must be used within <Accordion>.`);
  }
  return ctx;
}

function normalize(value: string | string[] | undefined): string[] {
  if (value === undefined || value === '') return [];
  return Array.isArray(value) ? value : [value];
}

/**
 * Stacked disclosure sections framed by lines. Headers are native buttons;
 * ArrowUp/ArrowDown/Home/End move between enabled headers (focus only,
 * Enter/Space toggles, per the APG accordion pattern).
 */
export function Accordion(props: AccordionProps) {
  const {
    type = 'single',
    value,
    defaultValue,
    onValueChange,
    collapsible = false,
    variant = 'default',
    disabled = false,
    className,
    children,
    onKeyDown,
    ...rest
  } = props;

  const isMultiple = type === 'multiple';
  const isControlled = value !== undefined;
  const [internalValues, setInternalValues] = useState<string[]>(() =>
    normalize(defaultValue)
  );
  const openValues = isControlled ? normalize(value) : internalValues;

  const toggle = useCallback(
    (itemValue: string) => {
      const isOpen = openValues.includes(itemValue);
      let next: string[];
      if (isMultiple) {
        next = isOpen
          ? openValues.filter((v) => v !== itemValue)
          : [...openValues, itemValue];
      } else if (isOpen) {
        if (!collapsible) return;
        next = [];
      } else {
        next = [itemValue];
      }
      if (!isControlled) {
        setInternalValues(next);
      }
      if (isMultiple) {
        (onValueChange as ((next: string[]) => void) | undefined)?.(next);
      } else {
        (onValueChange as ((next: string) => void) | undefined)?.(
          next[0] ?? ''
        );
      }
    },
    [collapsible, isControlled, isMultiple, onValueChange, openValues]
  );

  const ctx = useMemo<AccordionContextValue>(
    () => ({ openValues, toggle, disabled }),
    [openValues, toggle, disabled]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;

    const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;

    const target = e.target as HTMLElement;
    if (!target.closest('.lk-accordion-trigger')) return;

    const triggers = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>(
        '.lk-accordion-trigger:not(:disabled)'
      )
    );
    if (triggers.length === 0) return;

    const currentIndex = triggers.findIndex(
      (trigger) => trigger === document.activeElement
    );
    let nextIndex = currentIndex;
    if (e.key === 'ArrowDown') {
      nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % triggers.length;
    } else if (e.key === 'ArrowUp') {
      nextIndex =
        currentIndex <= 0 ? triggers.length - 1 : currentIndex - 1;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = triggers.length - 1;
    }

    const next = triggers[nextIndex];
    if (next) {
      e.preventDefault();
      next.focus();
    }
  };

  return (
    <AccordionContext.Provider value={ctx}>
      <div
        onKeyDown={handleKeyDown}
        className={cn('lk-accordion', `lk-accordion--${variant}`, className)}
        {...rest}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Identity reported through value/onValueChange. */
  value: string;
  /** Header content, rendered inside the trigger button. */
  title: ReactNode;
  disabled?: boolean;
  /** Heading element wrapping the trigger. Default: 3. */
  headingLevel?: AccordionHeadingLevel;
  children: ReactNode;
}

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  function AccordionItem(
    {
      value,
      title,
      disabled = false,
      headingLevel = 3,
      className,
      children,
      ...rest
    },
    ref
  ) {
    const ctx = useAccordionContext('AccordionItem');
    const uid = useId();
    const triggerId = `${uid}-trigger`;
    const panelId = `${uid}-panel`;
    const isOpen = ctx.openValues.includes(value);
    const isDisabled = disabled || ctx.disabled;
    const Heading = `h${headingLevel}` as ElementType;
    const state = isOpen ? 'open' : 'closed';

    return (
      <div
        ref={ref}
        data-state={state}
        data-disabled={isDisabled || undefined}
        className={cn(
          'lk-accordion-item',
          isOpen && 'lk-accordion-item--open',
          isDisabled && 'lk-accordion-item--disabled',
          className
        )}
        {...rest}
      >
        <Heading className="lk-accordion-heading">
          <button
            id={triggerId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            disabled={isDisabled}
            data-state={state}
            onClick={() => ctx.toggle(value)}
            className="lk-accordion-trigger"
          >
            <span className="lk-accordion-title">{title}</span>
            <svg
              className="lk-accordion-icon"
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden="true"
            >
              <path d="M3 6l5 5 5-5" />
            </svg>
          </button>
        </Heading>
        <div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          hidden={!isOpen}
          data-state={state}
          className="lk-accordion-panel"
        >
          {children}
        </div>
      </div>
    );
  }
);
