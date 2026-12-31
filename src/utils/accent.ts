import type { CSSProperties } from 'react';

/**
 * Custom accent color helpers.
 *
 * The design system's single ink color is driven by the `--lk-accent-rgb`
 * custom property (comma-separated RGB channels). CSS alone cannot split a
 * hex color into channels, so these helpers convert the formats people
 * actually specify colors in — hex, `rgb(...)`, or raw channels — into the
 * channel string the tokens expect.
 */

export interface RgbChannels {
  r: number;
  g: number;
  b: number;
}

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGB_FN_RE =
  /^rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})(?:\s*[,/]\s*[\d.]+%?)?\s*\)$/i;
const CHANNELS_RE = /^(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})$/;

function clampChannel(value: number): number | null {
  return Number.isInteger(value) && value >= 0 && value <= 255 ? value : null;
}

function channels(r: number, g: number, b: number): RgbChannels | null {
  const cr = clampChannel(r);
  const cg = clampChannel(g);
  const cb = clampChannel(b);
  return cr === null || cg === null || cb === null
    ? null
    : { r: cr, g: cg, b: cb };
}

/**
 * Parse a color into RGB channels. Accepts hex (`#2563eb`, `#36c`, with or
 * without `#`, alpha digits ignored), `rgb(37, 99, 235)` / `rgba(...)`, and
 * raw channels (`37, 99, 235`). Returns `null` for anything else.
 */
export function parseAccentColor(color: string): RgbChannels | null {
  const input = color.trim();

  const hex = HEX_RE.exec(input);
  if (hex) {
    let digits = hex[1]!;
    if (digits.length === 3) {
      digits = digits
        .split('')
        .map((d) => d + d)
        .join('');
    }
    return channels(
      parseInt(digits.slice(0, 2), 16),
      parseInt(digits.slice(2, 4), 16),
      parseInt(digits.slice(4, 6), 16)
    );
  }

  const fn = RGB_FN_RE.exec(input);
  if (fn) {
    return channels(Number(fn[1]), Number(fn[2]), Number(fn[3]));
  }

  const raw = CHANNELS_RE.exec(input);
  if (raw) {
    return channels(Number(raw[1]), Number(raw[2]), Number(raw[3]));
  }

  return null;
}

/**
 * Convert a color to the `"r, g, b"` channel string `--lk-accent-rgb`
 * expects, e.g. `hexToRgbChannels('#2563eb') === '37, 99, 235'`.
 * Returns `null` when the color cannot be parsed.
 */
export function hexToRgbChannels(color: string): string | null {
  const parsed = parseAccentColor(color);
  return parsed ? `${parsed.r}, ${parsed.g}, ${parsed.b}` : null;
}

/**
 * Convert RGB channels (or any parseable color) back to a `#rrggbb` hex
 * string, e.g. for syncing an `<input type="color">`. Returns `null` when
 * the input cannot be parsed.
 */
export function rgbChannelsToHex(color: string): string | null {
  const parsed = parseAccentColor(color);
  if (!parsed) return null;
  const part = (value: number) => value.toString(16).padStart(2, '0');
  return `#${part(parsed.r)}${part(parsed.g)}${part(parsed.b)}`;
}

/**
 * Build a style object that sets `--lk-accent-rgb` from any supported color
 * format, ready to spread onto a `.lk-theme` container (or `LkTheme`):
 *
 * ```tsx
 * <section className="lk-theme" style={accentStyle('#2563eb')}>...</section>
 * ```
 *
 * An unparseable color yields an empty object, so the default red applies.
 */
export function accentStyle(color: string): CSSProperties {
  const value = hexToRgbChannels(color);
  return value
    ? ({ '--lk-accent-rgb': value } as CSSProperties)
    : {};
}
