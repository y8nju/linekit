/**
 * Default CSS custom property values for the linekit two-color design system.
 * Strictly white background (#ffffff) and red ink/line (#d61f26) opacity tiers.
 */
export const LINEKIT_TOKENS = {
  bg: '#ffffff',
  redRgb: '214, 31, 38',
  line: 'rgb(214, 31, 38)',
  lineStrong: 'rgb(214, 31, 38)',
  lineSoft: 'rgba(214, 31, 38, 0.34)',
  lineFaint: 'rgba(214, 31, 38, 0.18)',
  text: 'rgb(214, 31, 38)',
  textSecondary: 'rgba(214, 31, 38, 0.78)',
  textMuted: 'rgba(214, 31, 38, 0.56)',
  textFaint: 'rgba(214, 31, 38, 0.36)',
  radius: '0px',
  lineWidth: '1px',
  lineWidthMd: '1.5px',
  lineWidthStrong: '2px',
  overlay: 'rgba(255, 255, 255, 0.88)',
} as const;

export const LINEKIT_CSS_VARS = {
  bg: '--bg',
  redRgb: '--red-rgb',
  line: '--line',
  lineStrong: '--line-strong',
  lineSoft: '--line-soft',
  lineFaint: '--line-faint',
  text: '--text',
  textSecondary: '--text-secondary',
  textMuted: '--text-muted',
  textFaint: '--text-faint',
  radius: '--radius',
  lineWidth: '--line-w',
  lineWidthMd: '--line-w-md',
  lineWidthStrong: '--line-w-strong',
  overlay: '--overlay',
  fontSans: '--font-sans',
  fontMono: '--font-mono',
  fontNum: '--font-num',
} as const;

export type LinekitTokenKey = keyof typeof LINEKIT_TOKENS;
export type LinekitCssVarName = (typeof LINEKIT_CSS_VARS)[keyof typeof LINEKIT_CSS_VARS];
