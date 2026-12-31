/**
 * Default CSS custom property values for the linekit two-color design system.
 * Strictly white background (#ffffff) and red ink/line (#d61f26) opacity tiers.
 * All custom properties carry the --lk- prefix.
 */
export const LINEKIT_TOKENS = {
  bg: '#ffffff',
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
