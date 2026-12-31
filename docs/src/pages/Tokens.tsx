import { useState, type ReactNode } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  LkTheme,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  hexToRgbChannels,
  parseAccentColor,
  rgbChannelsToHex,
} from 'linekit';
import { Code, Demo, Section } from '../components/Section';
import { useLanguage, useStrings, type Localized } from '../i18n';

/** Token names and values are code, shared across languages: [name, light, dark]. */
const TOKEN_VALUES: [string, string, string][] = [
  ['--lk-bg', '#ffffff', '#0a0a0a'],
  ['--lk-accent-rgb', '—', '—'],
  ['--lk-ink-rgb', 'var(--lk-accent-rgb, var(--lk-red-rgb))', 'var(--lk-accent-rgb, var(--lk-red-rgb))'],
  ['--lk-red-rgb', '214, 31, 38', '255, 77, 84'],
  ['--lk-line', 'rgb(var(--lk-ink-rgb))', 'rgb(var(--lk-ink-rgb))'],
  ['--lk-line-strong', 'rgb(var(--lk-ink-rgb))', 'rgb(var(--lk-ink-rgb))'],
  ['--lk-line-medium', 'rgba(var(--lk-ink-rgb), 0.65)', 'rgba(var(--lk-ink-rgb), 0.65)'],
  ['--lk-line-soft', 'rgba(var(--lk-ink-rgb), 0.34)', 'rgba(var(--lk-ink-rgb), 0.34)'],
  ['--lk-line-faint', 'rgba(var(--lk-ink-rgb), 0.18)', 'rgba(var(--lk-ink-rgb), 0.18)'],
  ['--lk-text', 'rgb(var(--lk-ink-rgb))', 'rgb(var(--lk-ink-rgb))'],
  ['--lk-text-secondary', 'rgba(var(--lk-ink-rgb), 0.94)', 'rgba(var(--lk-ink-rgb), 0.94)'],
  ['--lk-text-muted', 'rgba(var(--lk-ink-rgb), 0.9)', 'rgba(var(--lk-ink-rgb), 0.9)'],
  ['--lk-text-faint', 'rgba(var(--lk-ink-rgb), 0.7)', 'rgba(var(--lk-ink-rgb), 0.7)'],
  ['--lk-radius', '0px', '0px'],
  ['--lk-line-w / -md / -strong', '1px / 1.5px / 2px', '1px / 1.5px / 2px'],
  ['--lk-overlay', 'rgba(255, 255, 255, 0.88)', 'rgba(10, 10, 10, 0.88)'],
  ['--lk-font-sans / -mono / -num', 'Pretendard… / JetBrains Mono…', 'Pretendard… / JetBrains Mono…'],
];

/** Preset accents, all AA (4.5:1+) on the white canvas. */
const PRESETS: { hex: string; ko: string; en: string }[] = [
  { hex: '#d61f26', ko: '레드 (기본)', en: 'Red (default)' },
  { hex: '#1d4ed8', ko: '블루', en: 'Blue' },
  { hex: '#15803d', ko: '그린', en: 'Green' },
  { hex: '#7e22ce', ko: '퍼플', en: 'Purple' },
  { hex: '#961478', ko: '마젠타', en: 'Magenta' },
  { hex: '#c2410c', ko: '오렌지', en: 'Orange' },
  { hex: '#171717', ko: '블랙', en: 'Black' },
];

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (value: number) => {
    const srgb = value / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(hex: string, background: string): number {
  const fg = parseAccentColor(hex);
  const bg = parseAccentColor(background);
  if (!fg || !bg) return 0;
  const l1 = relativeLuminance(fg.r, fg.g, fg.b);
  const l2 = relativeLuminance(bg.r, bg.g, bg.b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: ReactNode;
  tableHead: [string, string, string, string];
  /** Aligned by index with TOKEN_VALUES. */
  tokenDesc: string[];
  demoTitle: string;
  demoLead: ReactNode;
  pickerLabel: string;
  hexLabel: string;
  hexHelper: string;
  hexError: string;
  rgbLabel: string;
  rgbHelper: string;
  rgbError: string;
  presetLabel: string;
  contrastOnLight: string;
  contrastOnDark: string;
  contrastPass: string;
  contrastFail: string;
  contrastNote: string;
  cardTitle: string;
  cardDesc: string;
  darkPreviewTitle: string;
  darkPreviewDesc: string;
  confirm: string;
  cancel: string;
  darkTitle: string;
  darkLead: ReactNode;
  darkCardTitle: string;
  darkCardDesc: string;
  note: ReactNode;
}> = {
  ko: {
    title: '디자인 토큰',
    subtitle: 'Tokens',
    lead: (
      <>
        모든 토큰은 호스트 앱과의 충돌을 피하기 위해 <code>--lk-</code>{' '}
        접두사를 씁니다. 잉크 컬러는 <code>--lk-accent-rgb</code>가 정식
        진입점입니다. 상위에서 지정하면 레드가 아닌 그 컬러로 전체가
        적용되고, 지정하지 않으면 테마 기본 레드로 떨어집니다. 파생
        토큰(<code>--lk-line</code>, <code>--lk-text</code> 등)은{' '}
        <code>:root</code>와 <code>.lk-theme</code> 양쪽에 선언되어 있어,
        컨테이너 단위 재정의가 실제로 반영됩니다.
      </>
    ),
    tableHead: ['토큰', '라이트', '다크', '용도'],
    tokenDesc: [
      '캔버스 배경 (라이트 화이트 / 다크 니어블랙)',
      '사용자 지정 액센트 RGB 채널 — 미설정 시 기본 레드',
      '해결된 잉크 채널 (액센트 우선, 없으면 레드)',
      '기본 레드 RGB 채널 (라이트 #d61f26 / 다크 #ff4d54), 구 재정의 방식 호환',
      '기본 직선·점선·박스 외곽선',
      '강조 경계선',
      '비텍스트 경계선 (대비 3:1 이상)',
      '보조 구분선·비활성 경계선',
      '얇은 그리드 보조선',
      '기본 본문·제목 텍스트',
      '보조 설명·레이블 (AA 4.5:1 이상)',
      '메타 정보·비활성 탭 (AA 4.5:1 이상)',
      '플레이스홀더·비활성 텍스트 전용',
      '전 컴포넌트 직각 모서리',
      '선 굵기 단계',
      '모달 반투명 캔버스 베일',
      '본문·모노·숫자 폰트',
    ],
    demoTitle: '사용자 지정 컬러',
    demoLead: (
      <>
        원하는 컬러를 고르면 아래 <code>LkTheme</code> 컨테이너 안쪽 전체가
        그 컬러로 바뀝니다. 앱 최상위를 감싸면 전역 적용, 섹션만 감싸면
        부분 적용입니다. 바깥쪽은 기본 레드 그대로입니다.
      </>
    ),
    pickerLabel: '컬러 피커',
    hexLabel: 'HEX',
    hexHelper: '예: #1d4ed8',
    hexError: 'hex 컬러 형식이 아닙니다.',
    rgbLabel: '--lk-accent-rgb 값',
    rgbHelper: '예: 29, 78, 216',
    rgbError: 'R, G, B 채널(0–255) 형식이 아닙니다.',
    presetLabel: '프리셋',
    contrastOnLight: '화이트 대비',
    contrastOnDark: '다크 대비',
    contrastPass: 'AA 통과',
    contrastFail: 'AA 미달 — 더 진하거나 밝은 톤을 고르세요',
    contrastNote:
      '본문 텍스트는 캔버스 대비 4.5:1(AA) 이상이어야 합니다. 다크 캔버스에서는 같은 컬러가 어두워 보일 수 있어 밝힌 변형을 따로 지정하는 편이 좋습니다.',
    cardTitle: '지정한 컬러의 카드',
    cardDesc: '이 안쪽의 선과 텍스트는 모두 지정한 액센트에서 파생됩니다.',
    darkPreviewTitle: '다크 캔버스 미리보기',
    darkPreviewDesc: '같은 액센트를 다크 컨테이너에 적용한 모습입니다.',
    confirm: '확인',
    cancel: '취소',
    darkTitle: '다크 모드',
    darkLead: (
      <>
        <code>data-theme=&quot;dark&quot;</code>를 <code>&lt;html&gt;</code>에
        붙이면 전역 다크 테마가 되고, <code>.lk-theme</code> 컨테이너에
        붙이면 그 안쪽만 반전됩니다. 배경은 니어블랙(<code>#0a0a0a</code>),
        기본 레드는 대비를 유지하도록 밝힌 <code>#ff4d54</code>로
        바뀝니다. 전역 액센트를 지정했다면 다크에서도 그 컬러가
        유지되므로, 필요하면 다크용 밝은 변형을 따로 지정하세요. 아래
        박스는 현재 테마와 무관하게 항상 다크로 렌더링됩니다.
      </>
    ),
    darkCardTitle: '다크 컨테이너의 카드',
    darkCardDesc: '선과 텍스트는 밝아진 레드에서 파생되고, 투명도 단계와 대비 규칙은 라이트와 같습니다.',
    note: (
      <>
        TypeScript에서는 <code>import {'{ LINEKIT_TOKENS, LINEKIT_DARK_TOKENS, LINEKIT_CSS_VARS }'}{' '}
        from &apos;linekit/tokens&apos;</code>로 기본값과 변수 이름을 참조할 수
        있습니다. hex 변환은 <code>hexToRgbChannels</code>, 스타일 객체는{' '}
        <code>accentStyle</code> 헬퍼를 쓰세요.
      </>
    ),
  },
  en: {
    title: 'Design Tokens',
    subtitle: '디자인 토큰',
    lead: (
      <>
        Every token uses the <code>--lk-</code> prefix to avoid colliding with
        the host app. The ink color&apos;s formal entry point is{' '}
        <code>--lk-accent-rgb</code>: set it above the components and
        everything recolors to your color instead of red; leave it unset and
        the theme&apos;s default red applies. Derived tokens (such as{' '}
        <code>--lk-line</code> and <code>--lk-text</code>) are declared on
        both <code>:root</code> and <code>.lk-theme</code>, so redefining
        them per container actually takes effect.
      </>
    ),
    tableHead: ['Token', 'Light', 'Dark', 'Used for'],
    tokenDesc: [
      'Canvas background (white in light, near-black in dark)',
      'Custom accent RGB channels — default red when unset',
      'Resolved ink channels (accent first, red otherwise)',
      'Default red RGB channels (#d61f26 light, #ff4d54 dark); legacy override still works',
      'Default solid, dashed, and box outlines',
      'Emphasized boundaries',
      'Non-text boundaries (contrast of at least 3:1)',
      'Supporting dividers and disabled boundaries',
      'Fine grid guide lines',
      'Default body and heading text',
      'Supporting descriptions and labels (AA, at least 4.5:1)',
      'Meta information and inactive tabs (AA, at least 4.5:1)',
      'Placeholders and disabled text only',
      'Square corners on every component',
      'Line weight steps',
      'Translucent canvas veil for modals',
      'Body, mono, and numeric fonts',
    ],
    demoTitle: 'Custom accent color',
    demoLead: (
      <>
        Pick a color and everything inside the <code>LkTheme</code> container
        below recolors to it. Wrap the whole app for a global recolor, or a
        single section for a local one. Everything outside stays the default
        red.
      </>
    ),
    pickerLabel: 'Color picker',
    hexLabel: 'HEX',
    hexHelper: 'e.g. #1d4ed8',
    hexError: 'Not a hex color.',
    rgbLabel: '--lk-accent-rgb value',
    rgbHelper: 'e.g. 29, 78, 216',
    rgbError: 'Not R, G, B channels (0–255).',
    presetLabel: 'Presets',
    contrastOnLight: 'On white',
    contrastOnDark: 'On dark',
    contrastPass: 'AA pass',
    contrastFail: 'Below AA — pick a darker or brighter tone',
    contrastNote:
      'Body text needs at least 4.5:1 (AA) against the canvas. The same color can read too dark on the dark canvas, so a brightened variant per theme is usually better.',
    cardTitle: 'Card in your color',
    cardDesc: 'Every line and text color in here is derived from the accent you picked.',
    darkPreviewTitle: 'Dark canvas preview',
    darkPreviewDesc: 'The same accent applied inside a dark container.',
    confirm: 'Confirm',
    cancel: 'Cancel',
    darkTitle: 'Dark mode',
    darkLead: (
      <>
        Put <code>data-theme=&quot;dark&quot;</code> on <code>&lt;html&gt;</code>{' '}
        for a global dark theme, or on an <code>.lk-theme</code> container to
        invert only its inside. The canvas becomes near-black (
        <code>#0a0a0a</code>) and the default red brightens to{' '}
        <code>#ff4d54</code> to keep contrast. A global accent stays in
        effect in dark mode too, so define a brighter dark variant when
        needed. The box below always renders dark, whatever the current
        theme is.
      </>
    ),
    darkCardTitle: 'Card in a dark container',
    darkCardDesc: 'Lines and text derive from the brightened red; the opacity tiers and contrast rules match the light theme.',
    note: (
      <>
        In TypeScript, reference the defaults and variable names with{' '}
        <code>import {'{ LINEKIT_TOKENS, LINEKIT_DARK_TOKENS, LINEKIT_CSS_VARS }'} from
        &apos;linekit/tokens&apos;</code>. Use <code>hexToRgbChannels</code>{' '}
        for hex conversion and <code>accentStyle</code> for a style object.
      </>
    ),
  },
};

export function Tokens() {
  const t = useStrings(STRINGS);
  const { lang } = useLanguage();
  const [hex, setHex] = useState('#961478');
  const [hexText, setHexText] = useState('#961478');
  const [rgbText, setRgbText] = useState('150, 24, 120');

  const channels = hexToRgbChannels(hex) ?? '';
  const lightContrast = contrastRatio(hex, '#ffffff');
  const darkContrast = contrastRatio(hex, '#0a0a0a');
  const hexValid = parseAccentColor(hexText) !== null;
  const rgbValid = parseAccentColor(rgbText) !== null;

  const applyHex = (next: string) => {
    const normalized = rgbChannelsToHex(next);
    if (!normalized) return;
    setHex(normalized);
    setHexText(normalized);
    setRgbText(hexToRgbChannels(normalized) ?? '');
  };

  const onHexText = (value: string) => {
    setHexText(value);
    const normalized = rgbChannelsToHex(value);
    if (normalized) {
      setHex(normalized);
      setRgbText(hexToRgbChannels(normalized) ?? '');
    }
  };

  const onRgbText = (value: string) => {
    setRgbText(value);
    const normalized = rgbChannelsToHex(value);
    if (normalized) {
      setHex(normalized);
      setHexText(normalized);
    }
  };

  const previewCard = (title: string, desc: string, eyebrow: string) => (
    <Card variant="strong">
      <CardHeader>
        <div>
          <CardEyebrow>{eyebrow}</CardEyebrow>
          <CardTitle>{title}</CardTitle>
        </div>
        <Badge variant="dashed" marker>
          ACCENT
        </Badge>
      </CardHeader>
      <CardContent>
        <CardDescription>{desc}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button size="sm">{t.confirm}</Button>
        <Button size="sm" variant="ghost">
          {t.cancel}
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <Section id="tokens" no="04" title={t.title} en={t.subtitle} lead={t.lead}>
      <Table grid>
        <TableHeader>
          <TableRow>
            {t.tableHead.map((head) => (
              <TableHead key={head}>{head}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {TOKEN_VALUES.map(([name, value, darkValue], i) => (
            <TableRow key={name}>
              <TableCell>
                <div className="g-swatch-row">
                  <span
                    className="g-swatch"
                    style={{ background: value.startsWith('#') || value.startsWith('rgb') ? value : undefined }}
                    aria-hidden="true"
                  />
                  <code className="g-token-name">{name}</code>
                </div>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{value}</code>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{darkValue}</code>
              </TableCell>
              <TableCell>{t.tokenDesc[i]}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <h3 className="g-h3">{t.demoTitle}</h3>
      <p className="g-lead">{t.demoLead}</p>
      <Demo>
        <div className="g-stack">
          <div className="g-accent-controls">
            <label className="g-accent-picker">
              <span>{t.pickerLabel}</span>
              <input
                type="color"
                value={hex}
                onChange={(e) => applyHex(e.target.value)}
                aria-label={t.pickerLabel}
              />
            </label>
            <Input
              label={t.hexLabel}
              value={hexText}
              onChange={(e) => onHexText(e.target.value)}
              helperText={t.hexHelper}
              error={hexValid ? undefined : t.hexError}
              numeric
            />
            <Input
              label={t.rgbLabel}
              value={rgbText}
              onChange={(e) => onRgbText(e.target.value)}
              helperText={t.rgbHelper}
              error={rgbValid ? undefined : t.rgbError}
              numeric
            />
          </div>
          <div>
            <p className="g-accent-preset-label">{t.presetLabel}</p>
            <div className="g-row">
              {PRESETS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  className={
                    hex === preset.hex
                      ? 'g-preset g-preset--active'
                      : 'g-preset'
                  }
                  onClick={() => applyHex(preset.hex)}
                  aria-pressed={hex === preset.hex}
                >
                  <span
                    className="g-preset-swatch"
                    style={{ background: preset.hex }}
                    aria-hidden="true"
                  />
                  {lang === 'ko' ? preset.ko : preset.en}
                </button>
              ))}
            </div>
          </div>
          <p className="g-accent-contrast">
            {t.contrastOnLight} {lightContrast.toFixed(2)}:1 (
            {lightContrast >= 4.5 ? t.contrastPass : t.contrastFail}) ·{' '}
            {t.contrastOnDark} {darkContrast.toFixed(2)}:1 (
            {darkContrast >= 4.5 ? t.contrastPass : t.contrastFail})
          </p>
          <div className="g-grid-2">
            <LkTheme accent={hex}>
              {previewCard(t.cardTitle, t.cardDesc, 'LK-THEME')}
            </LkTheme>
            <LkTheme accent={hex} theme="dark" style={{ padding: 16 }}>
              {previewCard(t.darkPreviewTitle, t.darkPreviewDesc, 'LK-THEME DARK')}
            </LkTheme>
          </div>
          <p className="g-note">{t.contrastNote}</p>
        </div>
      </Demo>
      <Code>{{
        ko: `import { LkTheme } from 'linekit';

// 앱 최상위를 감싸면 전역 적용 (hex 그대로 지정)
<LkTheme accent="${hex}">
  <App />
</LkTheme>

// 섹션만 부분 적용 + 다크 캔버스 조합
<LkTheme accent="${hex}" theme="dark">
  ...
</LkTheme>

// CSS만으로 전역 지정 (RGB 채널)
:root { --lk-accent-rgb: ${channels}; }

// 다크에서만 밝힌 변형으로 교체
[data-theme="dark"] { --lk-accent-rgb: ${channels}; }`,
        en: `import { LkTheme } from 'linekit';

// Wrap the app root to apply it globally (pass hex as-is)
<LkTheme accent="${hex}">
  <App />
</LkTheme>

// Apply to one section only, combined with a dark canvas
<LkTheme accent="${hex}" theme="dark">
  ...
</LkTheme>

// Set it globally with CSS only (RGB channels)
:root { --lk-accent-rgb: ${channels}; }

// Swap in a brighter variant for dark mode only
[data-theme="dark"] { --lk-accent-rgb: ${channels}; }`,
      }}</Code>
      <h3 className="g-h3">{t.darkTitle}</h3>
      <p className="g-lead">{t.darkLead}</p>
      <Demo>
        <div className="lk-theme" data-theme="dark" style={{ padding: 20 }}>
          <Card variant="strong">
            <CardHeader>
              <div>
                <CardEyebrow>DATA-THEME=&quot;DARK&quot;</CardEyebrow>
                <CardTitle>{t.darkCardTitle}</CardTitle>
              </div>
              <Badge variant="dashed" marker>
                DARK
              </Badge>
            </CardHeader>
            <CardContent>
              <CardDescription>{t.darkCardDesc}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button size="sm">{t.confirm}</Button>
              <Button size="sm" variant="ghost">
                {t.cancel}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Demo>
      <Code>{{
        ko: `<!-- 전역 다크 테마 -->
<html data-theme="dark">

{/* 컨테이너만 반전 (라이트 페이지 안의 다크 섹션, 반대도 가능) */}
<section className="lk-theme" data-theme="dark">
  ...
</section>`,
        en: `<!-- Global dark theme -->
<html data-theme="dark">

{/* Invert one container only (a dark section in a light page, or vice versa) */}
<section className="lk-theme" data-theme="dark">
  ...
</section>`,
      }}</Code>
      <p className="g-note">{t.note}</p>
    </Section>
  );
}
