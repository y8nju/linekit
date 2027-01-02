import { useMemo, useState } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  hexToRgbChannels,
  Input,
  LkTheme,
  parseAccentColor,
  Progress,
  Segmented,
  Select,
  Slider,
  Statistic,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
} from 'linekit';
import { BellIcon, HeartIcon, SearchIcon } from 'squarekit';
import { useStrings, type Localized } from '../../i18n';
import { Code } from '../../components/Section';
import { ExampleShell } from './ExampleShell';

const ACCENT_PRESETS = [
  { hex: '#d61f26' },
  { hex: '#2563eb' },
  { hex: '#15803d' },
  { hex: '#7c3aed' },
  { hex: '#ea580c' },
  { hex: '#111111' },
] as const;

const DEFAULT_ACCENT = '#d61f26';
/** Canvas colors the accent is checked against (light / dark `--lk-bg`). */
const CANVAS = { light: '#ffffff', dark: '#0a0a0a' } as const;

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  accent: string;
  accentColorLabel: string;
  accentHexLabel: string;
  presetNames: [string, string, string, string, string, string];
  contrast: (ratio: string) => string;
  contrastLow: (ratio: string) => string;
  mode: string;
  light: string;
  dark: string;
  previewLabel: string;
  snippetTitle: string;
  snippetReactComment: string;
  online: string;
  like: string;
  notifications: string;
  dashed: string;
  cancel: string;
  search: string;
  searchPlaceholder: string;
  category: string;
  categories: [string, string, string];
  notify: string;
  volume: string;
  periods: [string, string, string];
  usageEyebrow: string;
  usageTitle: string;
  workspace: string;
  storage: string;
  visitors: string;
  tags: [string, string, string];
  tabList: string;
  tabSettings: string;
  columns: [string, string, string, string];
  rows: { role: string; status: string; amount: string }[];
  savedTitle: string;
  savedMessage: string;
  personName: string;
}> = {
  ko: {
    title: '테마 플레이그라운드',
    en: 'Theme Playground',
    lead: '액센트 컬러와 다크 모드를 바꾸면 LkTheme으로 감싼 미리보기 영역만 다시 칠해집니다. 가이드 화면은 영향을 받지 않습니다.',
    accent: '액센트',
    accentColorLabel: '액센트 색상',
    accentHexLabel: '액센트 HEX',
    presetNames: ['레드', '블루', '그린', '바이올렛', '오렌지', '블랙'],
    contrast: (ratio) => `대비 ${ratio}:1 · WCAG AA 4.5:1 이상`,
    contrastLow: (ratio) => `경고: 대비 ${ratio}:1 · WCAG AA 기준 4.5:1 미만`,
    mode: '모드',
    light: '라이트',
    dark: '다크',
    previewLabel: '테마 미리보기',
    snippetTitle: '--lk-accent-rgb',
    snippetReactComment: '또는 React',
    online: '온라인',
    like: '좋아요',
    notifications: '알림',
    dashed: '점선',
    cancel: '취소',
    search: '검색',
    searchPlaceholder: '이름으로 찾기',
    category: '분류',
    categories: ['디자인', '개발', '문서'],
    notify: '알림 받기',
    volume: '볼륨',
    periods: ['일간', '주간', '월간'],
    usageEyebrow: '이번 달',
    usageTitle: '사용량',
    workspace: '아루의 워크스페이스',
    storage: '저장 공간',
    visitors: '방문자',
    tags: ['디자인', '완료', '보류'],
    tabList: '목록',
    tabSettings: '설정',
    columns: ['이름', '역할', '상태', '금액'],
    rows: [
      { role: '디자인', status: '진행 중', amount: '128,000' },
      { role: '개발', status: '완료', amount: '96,500' },
      { role: '문서', status: '대기', amount: '42,000' },
    ],
    savedTitle: '저장됐어요',
    savedMessage: '아루의 설정이 적용됐어요.',
    personName: '아루',
  },
  en: {
    title: 'Theme Playground',
    en: '테마 플레이그라운드',
    lead: 'Change the accent color and dark mode and only the preview wrapped in LkTheme repaints. The guide itself is unaffected.',
    accent: 'Accent',
    accentColorLabel: 'Accent color',
    accentHexLabel: 'Accent HEX',
    presetNames: ['Red', 'Blue', 'Green', 'Violet', 'Orange', 'Black'],
    contrast: (ratio) => `Contrast ${ratio}:1 · meets WCAG AA 4.5:1`,
    contrastLow: (ratio) => `Warning: contrast ${ratio}:1 · below WCAG AA 4.5:1`,
    mode: 'Mode',
    light: 'Light',
    dark: 'Dark',
    previewLabel: 'Theme preview',
    snippetTitle: '--lk-accent-rgb',
    snippetReactComment: 'Or in React',
    online: 'Online',
    like: 'Like',
    notifications: 'Notifications',
    dashed: 'Dashed',
    cancel: 'Cancel',
    search: 'Search',
    searchPlaceholder: 'Find by name',
    category: 'Category',
    categories: ['Design', 'Development', 'Docs'],
    notify: 'Get notifications',
    volume: 'Volume',
    periods: ['Day', 'Week', 'Month'],
    usageEyebrow: 'This month',
    usageTitle: 'Usage',
    workspace: "aru's workspace",
    storage: 'Storage',
    visitors: 'Visitors',
    tags: ['Design', 'Done', 'On hold'],
    tabList: 'List',
    tabSettings: 'Settings',
    columns: ['Name', 'Role', 'Status', 'Amount'],
    rows: [
      { role: 'Design', status: 'In progress', amount: '128,000' },
      { role: 'Development', status: 'Done', amount: '96,500' },
      { role: 'Docs', status: 'Waiting', amount: '42,000' },
    ],
    savedTitle: 'Saved',
    savedMessage: "aru's settings have been applied.",
    personName: 'aru',
  },
};

function normalizeHex(value: string): string | null {
  const v = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(v)) return `#${v.toLowerCase()}`;
  if (/^[0-9a-fA-F]{3}$/.test(v)) {
    return `#${v
      .split('')
      .map((c) => c + c)
      .join('')
      .toLowerCase()}`;
  }
  return null;
}

function luminance(hex: string): number {
  const rgb = parseAccentColor(hex);
  if (!rgb) return 0;
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function ThemePlaygroundExample() {
  const t = useStrings(STRINGS);
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [accentText, setAccentText] = useState(DEFAULT_ACCENT);
  const [dark, setDark] = useState(false);
  const [notify, setNotify] = useState(true);
  const [volume, setVolume] = useState(64);
  const [period, setPeriod] = useState('week');

  const ratio = contrastRatio(accent, dark ? CANVAS.dark : CANVAS.light);
  const lowContrast = ratio < 4.5;
  const hexInvalid = normalizeHex(accentText) === null;

  const snippet = useMemo(() => {
    const channels = hexToRgbChannels(accent) ?? '214, 31, 38';
    const selector = dark ? '[data-theme="dark"]' : ':root';
    return [
      `import 'linekit/tokens.css';`,
      `import 'linekit/components.css';`,
      ``,
      ...(dark ? [`<!-- <html data-theme="dark"> -->`, ``] : []),
      `${selector} {`,
      `  --lk-accent-rgb: ${channels}; /* ${accent} */`,
      `}`,
      ``,
      `// ${t.snippetReactComment}: <LkTheme accent="${accent}"${dark ? ' theme="dark"' : ''}>`,
    ].join('\n');
  }, [accent, dark, t]);

  const applyAccent = (value: string) => {
    const hex = normalizeHex(value);
    setAccentText(value);
    if (hex) setAccent(hex);
  };

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Button', slug: 'button' },
        { name: 'Input', slug: 'input' },
        { name: 'Select', slug: 'select' },
        { name: 'Switch', slug: 'switch' },
        { name: 'Slider', slug: 'slider' },
        { name: 'Segmented', slug: 'segmented' },
        { name: 'Card', slug: 'card' },
        { name: 'Tabs', slug: 'tabs' },
        { name: 'Table', slug: 'table' },
        { name: 'Tag', slug: 'tag' },
      ]}
    >
      <div className="g-ex-theme-controls">
        <div>
          <span className="g-ex-theme-label" id="theme-accent-label">
            {t.accent}
          </span>
          <div className="g-ex-theme-accent-row">
            <input
              type="color"
              className="g-ex-theme-color"
              aria-label={t.accentColorLabel}
              value={accent}
              onChange={(e) => applyAccent(e.target.value)}
            />
            <input
              type="text"
              className="g-ex-theme-hex"
              aria-label={t.accentHexLabel}
              aria-invalid={hexInvalid || undefined}
              value={accentText}
              spellCheck={false}
              onChange={(e) => applyAccent(e.target.value)}
              onBlur={() => setAccentText(accent)}
            />
          </div>
          <div className="g-ex-theme-presets" role="group" aria-labelledby="theme-accent-label">
            {ACCENT_PRESETS.map((preset, index) => (
              <button
                key={preset.hex}
                type="button"
                className={`g-ex-theme-preset${accent === preset.hex ? ' is-active' : ''}`}
                aria-pressed={accent === preset.hex}
                onClick={() => applyAccent(preset.hex)}
              >
                <span
                  className="g-ex-theme-preset-dot"
                  style={{ background: preset.hex }}
                  aria-hidden="true"
                />
                {t.presetNames[index]}
              </button>
            ))}
          </div>
          <p
            className={`g-ex-theme-contrast${lowContrast ? ' is-low' : ''}`}
            role={lowContrast ? 'alert' : undefined}
          >
            {lowContrast
              ? t.contrastLow(ratio.toFixed(2))
              : t.contrast(ratio.toFixed(2))}
          </p>
        </div>

        <div>
          <Segmented
            label={t.mode}
            value={dark ? 'dark' : 'light'}
            onValueChange={(value) => setDark(value === 'dark')}
            options={[
              { value: 'light', label: t.light },
              { value: 'dark', label: t.dark },
            ]}
          />
        </div>
      </div>

      <LkTheme
        accent={accent}
        theme={dark ? 'dark' : 'light'}
        className="g-ex-theme-preview"
        aria-label={t.previewLabel}
      >
        <div className="g-ex-stack">
          <div className="g-ex-row-between">
            <div className="g-ex-row">
              <Avatar name={t.personName} status="online" />
              <div>
                <div className="g-ex-strong">{t.personName}</div>
                <div className="g-ex-muted">aru@example.com</div>
              </div>
            </div>
            <Badge marker>{t.online}</Badge>
          </div>

          <div className="g-ex-row">
            <Button>
              <HeartIcon size={16} /> {t.like}
            </Button>
            <Button variant="secondary">
              <BellIcon size={16} /> {t.notifications}
            </Button>
            <Button variant="dashed">{t.dashed}</Button>
            <Button variant="ghost">{t.cancel}</Button>
          </div>

          <div className="g-ex-cols-even">
            <Input
              label={t.search}
              placeholder={t.searchPlaceholder}
              leftSlot={<SearchIcon size={16} />}
            />
            <Select
              label={t.category}
              defaultValue="design"
              options={[
                { value: 'design', label: t.categories[0] },
                { value: 'dev', label: t.categories[1] },
                { value: 'docs', label: t.categories[2] },
              ]}
            />
          </div>

          <div className="g-ex-cols-even">
            <Switch label={t.notify} checked={notify} onCheckedChange={setNotify} />
            <Slider
              label={t.volume}
              value={volume}
              onValueChange={setVolume}
              showValue
            />
          </div>

          <Segmented
            options={[
              { value: 'day', label: t.periods[0] },
              { value: 'week', label: t.periods[1] },
              { value: 'month', label: t.periods[2] },
            ]}
            value={period}
            onValueChange={setPeriod}
          />

          <div className="g-ex-cols-even">
            <Card>
              <CardHeader>
                <CardEyebrow>{t.usageEyebrow}</CardEyebrow>
                <CardTitle>{t.usageTitle}</CardTitle>
                <CardDescription>{t.workspace}</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={72} label={t.storage} showValue />
              </CardContent>
            </Card>
            <Card variant="dashed">
              <CardContent>
                <Statistic label={t.visitors} value={12480} delta={12.4} />
                <div className="g-ex-row" style={{ marginTop: 12 }}>
                  <Tag>{t.tags[0]}</Tag>
                  <Tag variant="strong">{t.tags[1]}</Tag>
                  <Tag variant="soft">{t.tags[2]}</Tag>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="list">
            <TabsList>
              <TabsTrigger value="list">{t.tabList}</TabsTrigger>
              <TabsTrigger value="settings">{t.tabSettings}</TabsTrigger>
            </TabsList>
            <TabsContent value="list">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.columns[0]}</TableHead>
                    <TableHead>{t.columns[1]}</TableHead>
                    <TableHead>{t.columns[2]}</TableHead>
                    <TableHead align="right">{t.columns[3]}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.rows.map((row) => (
                    <TableRow key={row.role}>
                      <TableCell>{t.personName}</TableCell>
                      <TableCell>{row.role}</TableCell>
                      <TableCell>{row.status}</TableCell>
                      <TableCell align="right">{row.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="settings">
              <Alert title={t.savedTitle} description={t.savedMessage} />
            </TabsContent>
          </Tabs>
        </div>
      </LkTheme>

      <div style={{ marginTop: 20 }}>
        <Code title={t.snippetTitle}>{snippet}</Code>
      </div>
    </ExampleShell>
  );
}
