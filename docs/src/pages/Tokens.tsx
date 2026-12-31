import { useState, type CSSProperties, type ReactNode } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'linekit';
import { Code, Demo, Section } from '../components/Section';
import { useStrings, type Localized } from '../i18n';

/** Token names and values are code, shared across languages: [name, light, dark]. */
const TOKEN_VALUES: [string, string, string][] = [
  ['--lk-bg', '#ffffff', '#0a0a0a'],
  ['--lk-red-rgb', '214, 31, 38', '255, 77, 84'],
  ['--lk-line', 'rgb(var(--lk-red-rgb))', 'rgb(var(--lk-red-rgb))'],
  ['--lk-line-strong', 'rgb(var(--lk-red-rgb))', 'rgb(var(--lk-red-rgb))'],
  ['--lk-line-medium', 'rgba(var(--lk-red-rgb), 0.65)', 'rgba(var(--lk-red-rgb), 0.65)'],
  ['--lk-line-soft', 'rgba(var(--lk-red-rgb), 0.34)', 'rgba(var(--lk-red-rgb), 0.34)'],
  ['--lk-line-faint', 'rgba(var(--lk-red-rgb), 0.18)', 'rgba(var(--lk-red-rgb), 0.18)'],
  ['--lk-text', 'rgb(var(--lk-red-rgb))', 'rgb(var(--lk-red-rgb))'],
  ['--lk-text-secondary', 'rgba(var(--lk-red-rgb), 0.94)', 'rgba(var(--lk-red-rgb), 0.94)'],
  ['--lk-text-muted', 'rgba(var(--lk-red-rgb), 0.9)', 'rgba(var(--lk-red-rgb), 0.9)'],
  ['--lk-text-faint', 'rgba(var(--lk-red-rgb), 0.7)', 'rgba(var(--lk-red-rgb), 0.7)'],
  ['--lk-radius', '0px', '0px'],
  ['--lk-line-w / -md / -strong', '1px / 1.5px / 2px', '1px / 1.5px / 2px'],
  ['--lk-overlay', 'rgba(255, 255, 255, 0.88)', 'rgba(10, 10, 10, 0.88)'],
  ['--lk-font-sans / -mono / -num', 'Pretendard… / JetBrains Mono…', 'Pretendard… / JetBrains Mono…'],
];

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: ReactNode;
  tableHead: [string, string, string, string];
  /** Aligned by index with TOKEN_VALUES. */
  tokenDesc: [
    string, string, string, string, string,
    string, string, string, string, string,
    string, string, string, string, string,
  ];
  demoTitle: string;
  demoLead: ReactNode;
  inputLabel: string;
  inputHelper: string;
  cardTitle: string;
  cardDesc: string;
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
        접두사를 씁니다. 파생 토큰(<code>--lk-line</code>,{' '}
        <code>--lk-text</code> 등)은 <code>:root</code>와{' '}
        <code>.lk-theme</code> 양쪽에 선언되어 있어, 컨테이너 단위 재정의가
        실제로 반영됩니다.
      </>
    ),
    tableHead: ['토큰', '라이트', '다크', '용도'],
    tokenDesc: [
      '캔버스 배경 (라이트 화이트 / 다크 니어블랙)',
      '기준 레드 RGB 채널 (라이트 #d61f26 / 다크 #ff4d54)',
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
    demoTitle: '.lk-theme 재정의 데모',
    demoLead: (
      <>
        아래 입력값이 <code>--lk-red-rgb</code>로 주입된{' '}
        <code>.lk-theme</code> 컨테이너 안쪽만 다른 톤으로 바뀝니다. 바깥쪽은
        기본 레드 그대로입니다.
      </>
    ),
    inputLabel: '--lk-red-rgb 값',
    inputHelper: '예: 180, 20, 30',
    cardTitle: '재정의된 톤의 카드',
    cardDesc: '이 안쪽의 선과 텍스트는 모두 주입된 RGB 채널에서 파생됩니다.',
    confirm: '확인',
    cancel: '취소',
    darkTitle: '다크 모드',
    darkLead: (
      <>
        <code>data-theme=&quot;dark&quot;</code>를 <code>&lt;html&gt;</code>에
        붙이면 전역 다크 테마가 되고, <code>.lk-theme</code> 컨테이너에
        붙이면 그 안쪽만 반전됩니다. 배경은 니어블랙(<code>#0a0a0a</code>),
        레드는 대비를 유지하도록 밝힌 <code>#ff4d54</code>로 바뀝니다.
        아래 박스는 현재 테마와 무관하게 항상 다크로 렌더링됩니다.
      </>
    ),
    darkCardTitle: '다크 컨테이너의 카드',
    darkCardDesc: '선과 텍스트는 밝아진 레드에서 파생되고, 투명도 단계와 대비 규칙은 라이트와 같습니다.',
    note: (
      <>
        TypeScript에서는 <code>import {'{ LINEKIT_TOKENS, LINEKIT_DARK_TOKENS, LINEKIT_CSS_VARS }'}{' '}
        from &apos;linekit/tokens&apos;</code>로 기본값과 변수 이름을 참조할 수
        있습니다.
      </>
    ),
  },
  en: {
    title: 'Design Tokens',
    subtitle: '디자인 토큰',
    lead: (
      <>
        Every token uses the <code>--lk-</code> prefix to avoid colliding with
        the host app. Derived tokens (such as <code>--lk-line</code> and{' '}
        <code>--lk-text</code>) are declared on both <code>:root</code> and{' '}
        <code>.lk-theme</code>, so redefining them per container actually takes
        effect.
      </>
    ),
    tableHead: ['Token', 'Light', 'Dark', 'Used for'],
    tokenDesc: [
      'Canvas background (white in light, near-black in dark)',
      'Base red RGB channels (#d61f26 light, #ff4d54 dark)',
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
    demoTitle: '.lk-theme override demo',
    demoLead: (
      <>
        Only the inside of the <code>.lk-theme</code> container, where the
        value below is injected as <code>--lk-red-rgb</code>, shifts to a
        different tone. Everything outside stays the default red.
      </>
    ),
    inputLabel: '--lk-red-rgb value',
    inputHelper: 'e.g. 180, 20, 30',
    cardTitle: 'Card in the overridden tone',
    cardDesc: 'Every line and text color in here is derived from the injected RGB channels.',
    confirm: 'Confirm',
    cancel: 'Cancel',
    darkTitle: 'Dark mode',
    darkLead: (
      <>
        Put <code>data-theme=&quot;dark&quot;</code> on <code>&lt;html&gt;</code>{' '}
        for a global dark theme, or on an <code>.lk-theme</code> container to
        invert only its inside. The canvas becomes near-black (
        <code>#0a0a0a</code>) and the red brightens to <code>#ff4d54</code> to
        keep contrast. The box below always renders dark, whatever the
        current theme is.
      </>
    ),
    darkCardTitle: 'Card in a dark container',
    darkCardDesc: 'Lines and text derive from the brightened red; the opacity tiers and contrast rules match the light theme.',
    note: (
      <>
        In TypeScript, reference the defaults and variable names with{' '}
        <code>import {'{ LINEKIT_TOKENS, LINEKIT_DARK_TOKENS, LINEKIT_CSS_VARS }'} from
        &apos;linekit/tokens&apos;</code>.
      </>
    ),
  },
};

export function Tokens() {
  const t = useStrings(STRINGS);
  const [rgb, setRgb] = useState('150, 24, 120');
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
          <div style={{ maxWidth: 320 }}>
            <Input
              label={t.inputLabel}
              value={rgb}
              onChange={(e) => setRgb(e.target.value)}
              helperText={t.inputHelper}
              numeric
            />
          </div>
          <div
            className="lk-theme"
            style={{ '--lk-red-rgb': rgb } as CSSProperties}
          >
            <Card variant="strong">
              <CardHeader>
                <div>
                  <CardEyebrow>LK-THEME CONTAINER</CardEyebrow>
                  <CardTitle>{t.cardTitle}</CardTitle>
                </div>
                <Badge variant="dashed" marker>
                  THEME
                </Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>{t.cardDesc}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button size="sm">{t.confirm}</Button>
                <Button size="sm" variant="ghost">
                  {t.cancel}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </Demo>
      <Code>{`<section
  className="lk-theme"
  style={{ '--lk-red-rgb': '180, 20, 30' } as React.CSSProperties}
>
  {/* 이 안쪽만 다른 레드 톤 */}
</section>

// 전역 톤을 바꾸려면 :root에서 재정의
// :root { --lk-red-rgb: 180, 20, 30; }`}</Code>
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
      <Code>{`<!-- 전역 다크 테마 -->
<html data-theme="dark">

{/* 컨테이너만 반전 (라이트 페이지 안의 다크 섹션, 반대도 가능) */}
<section className="lk-theme" data-theme="dark">
  ...
</section>`}</Code>
      <p className="g-note">{t.note}</p>
    </Section>
  );
}
