/**
 * Default CSS custom property values for the linekit two-color design system.
 * Light theme: white background (#ffffff) and red ink/line (#d61f26) opacity
 * tiers. Dark theme (data-theme="dark"): near-black background (#0a0a0a) and
 * a brightened red (#ff4d54) so the same tiers keep WCAG AA contrast.
 * All custom properties carry the --lk- prefix.
 *
 * Custom accent: `--lk-accent-rgb` is the formal entry point for recoloring
 * the ink. It is unset by default; when set (on :root or a .lk-theme
 * container) it wins over the legacy `--lk-red-rgb` override, and the
 * resolved channels are exposed as `--lk-ink-rgb`. The `accentRgb`/`inkRgb`
 * values below are the resolved defaults (the theme red).
 */
export const LINEKIT_TOKENS = {
  bg: '#ffffff',
  accentRgb: '214, 31, 38',
  inkRgb: '214, 31, 38',
  redRgb: '214, 31, 38',
  line: 'rgb(214, 31, 38)',
  lineStrong: 'rgb(214, 31, 38)',
  lineMedium: 'rgba(214, 31, 38, 0.65)',
  lineSoft: 'rgba(214, 31, 38, 0.34)',
  lineFaint: 'rgba(214, 31, 38, 0.18)',
  text: 'rgb(214, 31, 38)',
  textSecondary: 'rgba(214, 31, 38, 0.94)',
  textMuted: 'rgba(214, 31, 38, 0.9)',
  textFaint: 'rgba(214, 31, 38, 0.7)',
  radius: '0px',
  lineWidth: '1px',
  lineWidthMd: '1.5px',
  lineWidthStrong: '2px',
  overlay: 'rgba(255, 255, 255, 0.88)',
} as const;

export const LINEKIT_CSS_VARS = {
  bg: '--lk-bg',
  accentRgb: '--lk-accent-rgb',
  inkRgb: '--lk-ink-rgb',
  redRgb: '--lk-red-rgb',
  line: '--lk-line',
  lineStrong: '--lk-line-strong',
  lineMedium: '--lk-line-medium',
  lineSoft: '--lk-line-soft',
  lineFaint: '--lk-line-faint',
  text: '--lk-text',
  textSecondary: '--lk-text-secondary',
  textMuted: '--lk-text-muted',
  textFaint: '--lk-text-faint',
  radius: '--lk-radius',
  lineWidth: '--lk-line-w',
  lineWidthMd: '--lk-line-w-md',
  lineWidthStrong: '--lk-line-w-strong',
  overlay: '--lk-overlay',
  fontSans: '--lk-font-sans',
  fontMono: '--lk-font-mono',
  fontNum: '--lk-font-num',
} as const;

export type LinekitTokenKey = keyof typeof LINEKIT_TOKENS;
export type LinekitCssVarName = (typeof LINEKIT_CSS_VARS)[keyof typeof LINEKIT_CSS_VARS];

/** Token values under [data-theme="dark"]; geometry/font tokens are shared. */
export const LINEKIT_DARK_TOKENS = {
  bg: '#0a0a0a',
  accentRgb: '255, 77, 84',
  inkRgb: '255, 77, 84',
  redRgb: '255, 77, 84',
  line: 'rgb(255, 77, 84)',
  lineStrong: 'rgb(255, 77, 84)',
  lineMedium: 'rgba(255, 77, 84, 0.65)',
  lineSoft: 'rgba(255, 77, 84, 0.34)',
  lineFaint: 'rgba(255, 77, 84, 0.18)',
  text: 'rgb(255, 77, 84)',
  textSecondary: 'rgba(255, 77, 84, 0.94)',
  textMuted: 'rgba(255, 77, 84, 0.9)',
  textFaint: 'rgba(255, 77, 84, 0.7)',
  radius: '0px',
  lineWidth: '1px',
  lineWidthMd: '1.5px',
  lineWidthStrong: '2px',
  overlay: 'rgba(10, 10, 10, 0.88)',
} as const;
