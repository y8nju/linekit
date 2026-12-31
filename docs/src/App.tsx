import {
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Divider,
  Input,
  Modal,
  Pagination,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toast,
  Tooltip,
  useToast,
} from 'linekit';

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

const NAV: { title: string; items: { id: string; label: string }[] }[] = [
  {
    title: 'Guide',
    items: [
      { id: 'getting-started', label: '시작하기' },
      { id: 'principles', label: '디자인 원칙' },
      { id: 'tokens', label: '디자인 토큰' },
      { id: 'accessibility', label: '접근성' },
    ],
  },
  {
    title: 'Components',
    items: [
      { id: 'button', label: 'Button' },
      { id: 'card', label: 'Card' },
      { id: 'badge', label: 'Badge' },
      { id: 'input', label: 'Input' },
      { id: 'select', label: 'Select' },
      { id: 'textarea', label: 'Textarea' },
      { id: 'checkbox', label: 'Checkbox' },
      { id: 'switch', label: 'Switch' },
      { id: 'radio-group', label: 'RadioGroup' },
      { id: 'tabs', label: 'Tabs' },
      { id: 'table', label: 'Table' },
      { id: 'modal', label: 'Modal' },
      { id: 'toast', label: 'Toast' },
      { id: 'alert', label: 'Alert' },
      { id: 'tooltip', label: 'Tooltip' },
      { id: 'pagination', label: 'Pagination' },
      { id: 'divider', label: 'Divider' },
      { id: 'skeleton', label: 'Skeleton' },
    ],
  },
];

const ALL_IDS = NAV.flatMap((group) => group.items.map((item) => item.id));

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function Section({
  id,
  no,
  title,
  en,
  lead,
  children,
}: {
  id: string;
  no: string;
  title: string;
  en: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="g-section" aria-labelledby={`${id}-title`}>
      <div className="g-section-head">
        <span className="g-section-no">{no}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="g-section-en">{en}</span>
      </div>
      {lead && <p className="g-lead">{lead}</p>}
      {children}
    </section>
  );
}

function Demo({ children }: { children: ReactNode }) {
  return <div className="g-demo">{children}</div>;
}

function Code({ title = 'Code', children }: { title?: string; children: string }) {
  const { toast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      toast({ title: '복사됨', message: '코드 스니펫을 클립보드에 복사했습니다.' });
    } catch {
      toast({
        title: '복사 실패',
        message: '브라우저가 클립보드 접근을 막았습니다. 직접 선택해 복사하세요.',
        variant: 'strong',
      });
    }
  };
  return (
    <div className="g-code">
      <div className="g-code-head">
        <span>{title}</span>
        <Button variant="ghost" size="sm" onClick={copy}>
          복사
        </Button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

type PropRow = [name: string, type: string, def: string, desc: string];

function PropsTable({ rows, note }: { rows: PropRow[]; note?: ReactNode }) {
  return (
    <>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
            <TableHead>타입</TableHead>
            <TableHead>기본값</TableHead>
            <TableHead>설명</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([name, type, def, desc]) => (
            <TableRow key={name}>
              <TableCell>
                <code className="g-token-name">{name}</code>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{type}</code>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{def}</code>
              </TableCell>
              <TableCell>{desc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {note && <p className="g-note">{note}</p>}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Guide sections                                                      */
/* ------------------------------------------------------------------ */

function GettingStarted() {
  return (
    <Section
      id="getting-started"
      no="01"
      title="시작하기"
      en="Getting Started"
      lead={
        <>
          linekit은 런타임 의존성이 0개인 React 컴포넌트 라이브러리입니다. 순수 CSS
          변수 토큰과 컴포넌트 CSS만으로 동작하므로 Tailwind 없이 바로 쓸 수
          있습니다. <code>react &gt;= 18</code>과 <code>react-dom &gt;= 18</code>
          (Modal 포털)이 필요합니다.
        </>
      }
    >
      <h3 className="g-h3">설치</h3>
      <Code title="Terminal">npm install linekit</Code>

      <h3 className="g-h3">스타일 불러오기</h3>
      <p className="g-lead">
        앱 진입점에서 전체 스타일시트를 한 번 import 합니다. 전역 문서 기본값
        (body·제목·링크·스크롤바·모션 감소)은 <code>base.css</code>로 분리되어
        있어, 필요 없으면 토큰과 컴포넌트 스타일만 가져갈 수 있습니다.
      </p>
      <Code title="main.tsx">{`import 'linekit/styles.css'; // 토큰 + base + 컴포넌트 전체

// 또는 분리해서:
import 'linekit/tokens.css';     // CSS 변수 토큰 + .lk-box / .lk-rule 유틸리티
import 'linekit/base.css';       // (선택) 전역 문서 기본값
import 'linekit/components.css'; // 컴포넌트 스타일 (.lk-*)`}</Code>

      <h3 className="g-h3">첫 컴포넌트</h3>
      <Demo>
        <div className="g-row">
          <Button>저장</Button>
          <Button variant="dashed">임시 저장</Button>
          <Badge variant="double" marker numeric>
            REV-04
          </Badge>
        </div>
      </Demo>
      <Code>{`import { Badge, Button } from 'linekit';
import 'linekit/styles.css';

export function Toolbar() {
  return (
    <div>
      <Button>저장</Button>
      <Button variant="dashed">임시 저장</Button>
      <Badge variant="double" marker numeric>REV-04</Badge>
    </div>
  );
}`}</Code>
      <p className="g-note">
        <strong>패키지 진입점</strong> — <code>linekit</code>(전체),{' '}
        <code>linekit/components</code>(컴포넌트만), <code>linekit/tokens</code>
        (토큰 상수 <code>LINEKIT_TOKENS</code> / <code>LINEKIT_CSS_VARS</code>)를
        제공합니다.
      </p>
    </Section>
  );
}

function Principles() {
  const rules: [string, string][] = [
    ['두 컬러만', '화이트 배경(#FFFFFF)과 레드 계열(--lk-line, --lk-text 및 투명도 단계)만 사용합니다. 검정·회색 텍스트는 없습니다.'],
    ['선과 각진 박스', '채움 블록·사진·그라데이션 없이 직선, 점선, 이중선, 각진 박스 라인으로만 위계를 만듭니다.'],
    ['모서리는 0px', '모든 컴포넌트의 border-radius는 --lk-radius: 0px 로 고정됩니다.'],
    ['위계는 선의 종류로', '강조는 색을 바꾸는 대신 선 굵기(1px → 1.5px → 2px)와 종류(실선/점선/이중선)로 표현합니다.'],
    ['투명도는 단계로', '레드의 투명도 단계가 유일한 명도 축입니다. 단, 읽어야 하는 텍스트는 AA 대비를 지키는 단계까지만 옅어집니다.'],
  ];
  return (
    <Section
      id="principles"
      no="02"
      title="디자인 원칙"
      en="Principles"
      lead="건축 도면의 선 언어에서 가져온 엄격한 두 컬러 시스템입니다. 아래 다섯 가지 규칙이 모든 컴포넌트와 이 가이드 자체를 지배합니다."
    >
      <div className="g-grid-2">
        {rules.map(([title, desc], i) => (
          <Card key={title} variant={i === 0 ? 'double' : 'default'}>
            <CardHeader>
              <div>
                <CardEyebrow>RULE {String(i + 1).padStart(2, '0')}</CardEyebrow>
                <CardTitle>{title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
        <Card variant="dashed">
          <CardHeader>
            <div>
              <CardEyebrow>LINE TYPES</CardEyebrow>
              <CardTitle>선의 종류</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="g-stack">
              <Divider variant="default" spacing="none" label="실선 default" />
              <Divider variant="dashed" spacing="none" label="점선 dashed" />
              <Divider variant="dotted" spacing="none" label="점 dotted" />
              <Divider variant="double" spacing="none" label="이중선 double" />
              <Divider variant="soft" spacing="none" label="연한 선 soft" />
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

const TOKEN_ROWS: [string, string, string][] = [
  ['--lk-bg', '#ffffff', '전역 화이트 배경'],
  ['--lk-red-rgb', '214, 31, 38', '기준 레드 RGB 채널 (#d61f26)'],
  ['--lk-line', 'rgb(var(--lk-red-rgb))', '기본 직선·점선·박스 외곽선'],
  ['--lk-line-strong', 'rgb(var(--lk-red-rgb))', '강조 경계선'],
  ['--lk-line-medium', 'rgba(var(--lk-red-rgb), 0.65)', '비텍스트 경계선 (대비 3:1 이상)'],
  ['--lk-line-soft', 'rgba(var(--lk-red-rgb), 0.34)', '보조 구분선·비활성 경계선'],
  ['--lk-line-faint', 'rgba(var(--lk-red-rgb), 0.18)', '얇은 그리드 보조선'],
  ['--lk-text', 'rgb(var(--lk-red-rgb))', '기본 본문·제목 텍스트'],
  ['--lk-text-secondary', 'rgba(var(--lk-red-rgb), 0.94)', '보조 설명·레이블 (AA 4.5:1 이상)'],
  ['--lk-text-muted', 'rgba(var(--lk-red-rgb), 0.9)', '메타 정보·비활성 탭 (AA 4.5:1 이상)'],
  ['--lk-text-faint', 'rgba(var(--lk-red-rgb), 0.7)', '플레이스홀더·비활성 텍스트 전용'],
  ['--lk-radius', '0px', '전 컴포넌트 직각 모서리'],
  ['--lk-line-w / -md / -strong', '1px / 1.5px / 2px', '선 굵기 단계'],
  ['--lk-overlay', 'rgba(255, 255, 255, 0.88)', '모달 화이트 반투명 베일'],
  ['--lk-font-sans / -mono / -num', 'Pretendard… / JetBrains Mono…', '본문·모노·숫자 폰트'],
];

function Tokens() {
  const [rgb, setRgb] = useState('150, 24, 120');
  return (
    <Section
      id="tokens"
      no="03"
      title="디자인 토큰"
      en="Tokens"
      lead={
        <>
          모든 토큰은 호스트 앱과의 충돌을 피하기 위해 <code>--lk-</code>{' '}
          접두사를 씁니다. 파생 토큰(<code>--lk-line</code>,{' '}
          <code>--lk-text</code> 등)은 <code>:root</code>와{' '}
          <code>.lk-theme</code> 양쪽에 선언되어 있어, 컨테이너 단위 재정의가
          실제로 반영됩니다.
        </>
      }
    >
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>토큰</TableHead>
            <TableHead>기본값</TableHead>
            <TableHead>용도</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {TOKEN_ROWS.map(([name, value, desc]) => (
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
              <TableCell>{desc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <h3 className="g-h3">.lk-theme 재정의 데모</h3>
      <p className="g-lead">
        아래 입력값이 <code>--lk-red-rgb</code>로 주입된{' '}
        <code>.lk-theme</code> 컨테이너 안쪽만 다른 톤으로 바뀝니다. 바깥쪽은
        기본 레드 그대로입니다.
      </p>
      <Demo>
        <div className="g-stack">
          <div style={{ maxWidth: 320 }}>
            <Input
              label="--lk-red-rgb 값"
              value={rgb}
              onChange={(e) => setRgb(e.target.value)}
              helperText="예: 180, 20, 30"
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
                  <CardTitle>재정의된 톤의 카드</CardTitle>
                </div>
                <Badge variant="dashed" marker>
                  THEME
                </Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  이 안쪽의 선과 텍스트는 모두 주입된 RGB 채널에서 파생됩니다.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button size="sm">확인</Button>
                <Button size="sm" variant="ghost">
                  취소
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
      <p className="g-note">
        TypeScript에서는 <code>import {'{ LINEKIT_TOKENS, LINEKIT_CSS_VARS }'}{' '}
        from 'linekit/tokens'</code>로 기본값과 변수 이름을 참조할 수 있습니다.
      </p>
    </Section>
  );
}

function Accessibility() {
  return (
    <Section
      id="accessibility"
      no="04"
      title="접근성"
      en="Accessibility"
      lead="두 컬러 제약 안에서도 WCAG 기준을 지키는 것이 linekit의 전제입니다. 위계는 색을 옅게 만드는 대신 선의 종류·굵기와 글자 굵기·크기로 만듭니다."
    >
      <h3 className="g-h3">대비 규칙</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>토큰</TableHead>
            <TableHead>투명도</TableHead>
            <TableHead>흰 배경 대비</TableHead>
            <TableHead>사용 범위</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text</code></TableCell>
            <TableCell numeric>1.00</TableCell>
            <TableCell numeric>약 5.1:1</TableCell>
            <TableCell>본문·제목</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-secondary</code></TableCell>
            <TableCell numeric>0.94</TableCell>
            <TableCell numeric>약 4.8:1</TableCell>
            <TableCell>보조 설명·레이블 (AA 통과)</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-muted</code></TableCell>
            <TableCell numeric>0.90</TableCell>
            <TableCell numeric>약 4.6:1</TableCell>
            <TableCell>메타 정보·비활성 탭 (AA 통과)</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-faint</code></TableCell>
            <TableCell numeric>0.70</TableCell>
            <TableCell numeric>약 3.4:1</TableCell>
            <TableCell>플레이스홀더·비활성 텍스트 전용</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-line-medium</code></TableCell>
            <TableCell numeric>0.65</TableCell>
            <TableCell numeric>3:1 이상</TableCell>
            <TableCell>비텍스트 경계선 (WCAG 1.4.11)</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="g-note">
        <strong>규칙</strong> — 읽어야 하는 텍스트는 투명도 0.90 아래로 내리지
        않습니다. <code>--lk-red-rgb</code>를 재정의할 때도 같은 대비를
        유지하세요.
      </p>

      <h3 className="g-h3">키보드 조작</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>컴포넌트</TableHead>
            <TableHead>키</TableHead>
            <TableHead>동작</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Tabs</TableCell>
            <TableCell>
              <span className="g-kbd">←</span> <span className="g-kbd">→</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>탭 이동과 동시에 활성화 (roving tabindex). 초기값이 없어도 첫 탭으로 진입할 수 있습니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Modal</TableCell>
            <TableCell><span className="g-kbd">Esc</span> <span className="g-kbd">Tab</span></TableCell>
            <TableCell>Esc로 닫기, 포커스 트랩, 닫을 때 원래 위치로 포커스 복원.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Checkbox / Switch</TableCell>
            <TableCell><span className="g-kbd">Space</span></TableCell>
            <TableCell>토글. Switch는 role="switch" + aria-checked를 노출합니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>RadioGroup</TableCell>
            <TableCell>
              <span className="g-kbd">↑</span> <span className="g-kbd">↓</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>이동과 동시에 선택 (roving tabindex, 비활성 항목 건너뜀). 네이티브 radio라 폼 제출도 동작합니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Tooltip</TableCell>
            <TableCell>호버 / 포커스 <span className="g-kbd">Esc</span></TableCell>
            <TableCell>호버와 키보드 포커스 모두에서 열리고 Esc로 닫힙니다. aria-describedby로 트리거와 연결됩니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Alert / Pagination</TableCell>
            <TableCell><span className="g-kbd">Tab</span> <span className="g-kbd">Enter</span></TableCell>
            <TableCell>Alert는 role=&quot;status&quot;/&quot;alert&quot;로 공지되고, Pagination 현재 페이지는 aria-current=&quot;page&quot;와 이중선으로 표시됩니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Toast</TableCell>
            <TableCell>호버 / 포커스</TableCell>
            <TableCell>자동 닫힘 타이머가 멈춥니다. 상시 라이브 영역이 스크린리더에 알립니다.</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="g-note">
        모든 인터랙티브 요소는 포커스 링(점선 외곽선)을 표시하고,{' '}
        <code>prefers-reduced-motion</code> 환경에서는 애니메이션이 사실상
        꺼집니다(<code>base.css</code> 포함 시).
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Component sections                                                  */
/* ------------------------------------------------------------------ */

function ButtonSection() {
  const [loading, setLoading] = useState(false);
  return (
    <Section
      id="button"
      no="05"
      title="Button"
      en="Component"
      lead="채움 없이 선의 굵기와 종류만으로 위계를 표현합니다. primary는 2px 직선, ghost는 무테에서 호버 시 점선이 나타납니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Button variant="primary">primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button variant="dashed">dashed</Button>
            <Button variant="double">double</Button>
            <Button variant="ghost">ghost</Button>
          </div>
          <div className="g-row">
            <Button size="sm">sm</Button>
            <Button size="md">md</Button>
            <Button size="lg">lg</Button>
            <Button size="icon" aria-label="추가">+</Button>
            <Button disabled>disabled</Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true);
                window.setTimeout(() => setLoading(false), 1600);
              }}
            >
              {loading ? '처리 중' : 'loading 데모'}
            </Button>
          </div>
          <Button variant="dashed" fullWidth>
            fullWidth
          </Button>
        </div>
      </Demo>
      <Code>{`import { Button } from 'linekit';

<Button variant="primary">저장</Button>
<Button variant="dashed" size="sm">임시 저장</Button>
<Button loading>처리 중</Button>
<Button variant="ghost" fullWidth>전체 너비</Button>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'primary' | 'secondary' | 'dashed' | 'double' | 'ghost'", "'primary'", '선의 종류·굵기로 표현하는 위계'],
          ['size', "'sm' | 'md' | 'lg' | 'icon'", "'md'", '크기. icon은 정사각형'],
          ['fullWidth', 'boolean', 'false', '부모 너비를 가득 채움'],
          ['loading', 'boolean', 'false', '사각 라인 스피너 표시 + 비활성 + aria-busy'],
          ['...rest', 'ButtonHTMLAttributes', '—', 'type 기본값은 "button"'],
        ]}
      />
    </Section>
  );
}

function CardSection() {
  return (
    <Section
      id="card"
      no="06"
      title="Card"
      en="Component"
      lead="각진 박스 프레임과 헤더·본문·푸터 슬롯으로 구성합니다. 배경 채움 없이 외곽선의 종류만 바뀝니다."
    >
      <Demo>
        <div className="g-grid-2">
          {(['default', 'strong', 'dashed', 'double', 'soft'] as const).map(
            (variant) => (
              <Card key={variant} variant={variant}>
                <CardHeader>
                  <div>
                    <CardEyebrow>CARD</CardEyebrow>
                    <CardTitle>{variant}</CardTitle>
                  </div>
                  <Badge variant="soft">{variant}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    variant="{variant}" 카드입니다.
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="secondary">열기</Button>
                </CardFooter>
              </Card>
            )
          )}
          <Card padding="lg">
            <CardContent>
              <CardDescription>
                padding="lg" — none / sm / md / lg 단계가 있습니다.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </Demo>
      <Code>{`import {
  Card, CardHeader, CardEyebrow, CardTitle,
  CardDescription, CardContent, CardFooter,
} from 'linekit';

<Card variant="strong">
  <CardHeader>
    <div>
      <CardEyebrow>SHEET 01</CardEyebrow>
      <CardTitle>도면 사양서</CardTitle>
    </div>
  </CardHeader>
  <CardContent>
    <CardDescription>설명 텍스트</CardDescription>
  </CardContent>
  <CardFooter>…</CardFooter>
</Card>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'strong' | 'dashed' | 'double' | 'soft'", "'default'", '외곽선의 종류'],
          ['padding', "'none' | 'sm' | 'md' | 'lg'", "'md'", '내부 여백'],
          ['슬롯', 'CardHeader / CardEyebrow / CardTitle / CardDescription / CardContent / CardFooter', '—', '각 슬롯은 div/제목 요소에 클래스만 입힌 얇은 래퍼'],
        ]}
      />
    </Section>
  );
}

function BadgeSection() {
  return (
    <Section
      id="badge"
      no="07"
      title="Badge"
      en="Component"
      lead="작은 각진 태그입니다. marker는 빈 사각 프레임 마커를, numeric은 tabular 숫자를 적용합니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Badge variant="default">default</Badge>
            <Badge variant="strong">strong</Badge>
            <Badge variant="dashed">dashed</Badge>
            <Badge variant="soft">soft</Badge>
            <Badge variant="double">double</Badge>
          </div>
          <div className="g-row">
            <Badge marker>marker</Badge>
            <Badge numeric>1,200.0 MM</Badge>
            <Badge strikethrough>취소선</Badge>
            <Badge size="sm">sm</Badge>
            <Badge size="md">md</Badge>
          </div>
        </div>
      </Demo>
      <Code>{`import { Badge } from 'linekit';

<Badge variant="double" marker numeric>REV-04</Badge>
<Badge variant="dashed">검토 중</Badge>
<Badge strikethrough>폐기</Badge>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '테두리 선의 종류'],
          ['size', "'sm' | 'md'", "'md'", '크기'],
          ['marker', 'boolean', 'false', '라벨 앞 빈 사각 마커'],
          ['numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
          ['strikethrough', 'boolean', 'false', '취소선'],
        ]}
      />
    </Section>
  );
}

function InputSection() {
  const [value, setValue] = useState('');
  return (
    <Section
      id="input"
      no="08"
      title="Input"
      en="Component"
      lead="label·helperText·error를 내장한 텍스트 입력입니다. error는 role=&quot;alert&quot;와 aria-describedby로 자동 연결됩니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Input
            label="도면명"
            placeholder="예: A-101 평면도"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            helperText="입력값은 이 데모 안에서만 유지됩니다."
          />
          <Input label="치수 (MM)" placeholder="1,200.0" numeric rightSlot="MM" />
          <Input label="underline" variant="underline" placeholder="하단 직선만" />
          <Input label="dashed" variant="dashed" placeholder="점선 박스" leftSlot="◇" />
          <Input
            label="오류 상태"
            defaultValue="잘못된 값"
            error="허용 범위를 벗어났습니다."
          />
          <Input label="비활성" placeholder="disabled" disabled />
        </div>
        <Divider variant="dashed" label="SIZES" />
        <div className="g-row" style={{ alignItems: 'flex-end' }}>
          <Input size="sm" placeholder="sm" aria-label="sm 크기" />
          <Input size="md" placeholder="md" aria-label="md 크기" />
          <Input size="lg" placeholder="lg" aria-label="lg 크기" />
        </div>
      </Demo>
      <Code>{`import { Input } from 'linekit';

<Input
  label="도면명"
  placeholder="예: A-101 평면도"
  helperText="도면 번호를 포함해 입력하세요."
/>
<Input label="치수" numeric rightSlot="MM" />
<Input label="이메일" error="형식이 올바르지 않습니다." />`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", '박스 / 하단 직선 / 점선 박스'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
          ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. error 시 aria-invalid 자동'],
          ['leftSlot / rightSlot', 'ReactNode', '—', '입력 안쪽 좌우 슬롯 (장식용, aria-hidden)'],
          ['numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
          ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
          ['...rest', 'InputHTMLAttributes', '—', '네이티브 input 속성 그대로'],
        ]}
      />
    </Section>
  );
}

function SelectSection() {
  const [sheet, setSheet] = useState('');
  return (
    <Section
      id="select"
      no="09"
      title="Select"
      en="Component"
      lead="네이티브 select에 레드 선형 화살표를 입힌 컴포넌트입니다. options 배열과 그룹(optgroup)을 모두 지원합니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Select
            label="도면 선택"
            placeholder="도면을 고르세요"
            value={sheet}
            onChange={(e) => setSheet(e.target.value)}
            options={[
              {
                label: '건축',
                options: [
                  { value: 'a101', label: 'A-101 평면도' },
                  { value: 'a201', label: 'A-201 입면도' },
                ],
              },
              {
                label: '구조',
                options: [
                  { value: 's101', label: 'S-101 기초도' },
                  { value: 's102', label: 'S-102 골조도', disabled: true },
                ],
              },
            ]}
            helperText={sheet ? `선택됨: ${sheet}` : '그룹 옵션 예시'}
          />
          <Select
            label="underline"
            variant="underline"
            placeholder="선택"
            options={[
              { value: '1', label: '옵션 1' },
              { value: '2', label: '옵션 2' },
            ]}
          />
          <Select
            label="오류 상태"
            error="필수 항목입니다."
            placeholder="선택"
            options={[{ value: '1', label: '옵션 1' }]}
          />
          <Select label="비활성" disabled placeholder="disabled" options={[]} />
        </div>
      </Demo>
      <Code>{`import { Select } from 'linekit';

<Select
  label="도면 선택"
  placeholder="도면을 고르세요"
  options={[
    { label: '건축', options: [{ value: 'a101', label: 'A-101 평면도' }] },
    { value: 'etc', label: '기타' },
  ]}
/>`}</Code>
      <PropsTable
        rows={[
          ['options', 'readonly (SelectOption | SelectOptionGroup)[]', '—', '옵션 배열. 그룹은 optgroup으로 렌더링. children 직접 전달도 가능'],
          ['placeholder', 'string', '—', 'value=""인 첫 옵션'],
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
          ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성'],
        ]}
      />
    </Section>
  );
}

function TextareaSection() {
  const [memo, setMemo] = useState('');
  return (
    <Section
      id="textarea"
      no="10"
      title="Textarea"
      en="Component"
      lead="Input과 같은 label·helperText·error 구성을 가진 여러 줄 입력입니다. autoResize를 켜면 내용에 맞춰 높이가 자라고 maxRows에서 멈춥니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Textarea
            label="검수 메모"
            placeholder="예: A축 치수 재확인 필요"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            helperText="입력값은 이 데모 안에서만 유지됩니다."
            rows={4}
          />
          <Textarea
            label="자동 높이 (autoResize)"
            placeholder="줄을 늘려 보세요"
            autoResize
            maxRows={6}
            rows={2}
          />
          <Textarea label="underline" variant="underline" placeholder="하단 직선만" rows={3} />
          <Textarea label="dashed" variant="dashed" placeholder="점선 박스" rows={3} />
          <Textarea
            label="오류 상태"
            defaultValue="너무 짧음"
            error="최소 20자 이상 입력하세요."
            rows={3}
          />
          <Textarea label="비활성" placeholder="disabled" disabled rows={3} />
        </div>
      </Demo>
      <Code>{`import { Textarea } from 'linekit';

<Textarea
  label="검수 메모"
  placeholder="예: A축 치수 재확인 필요"
  helperText="도면 번호를 포함해 입력하세요."
  rows={4}
/>
<Textarea label="설명" autoResize maxRows={6} />`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '글자·패딩 크기'],
          ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성. error 시 aria-invalid 자동'],
          ['rows', 'number', '4', '초기 표시 줄 수'],
          ['autoResize / maxRows', 'boolean / number', 'false / 10', '내용에 맞춰 높이 자동 조절, maxRows에서 스크롤'],
          ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
          ['...rest', 'TextareaHTMLAttributes', '—', '네이티브 textarea 속성 그대로'],
        ]}
      />
    </Section>
  );
}

function CheckboxSection() {
  const [checked, setChecked] = useState(true);
  const [partial, setPartial] = useState(true);
  return (
    <Section
      id="checkbox"
      no="11"
      title="Checkbox"
      en="Component"
      lead="빈 사각 박스에 레드 체크 스트로크를 그립니다. Switch와 같은 onCheckedChange(checked) 콜백과 네이티브 onChange를 모두 지원합니다."
    >
      <Demo>
        <div className="g-stack">
          <Checkbox
            label="검수 완료"
            description="외곽 프레임 치수를 확인했습니다."
            checked={checked}
            onCheckedChange={setChecked}
          />
          <Checkbox
            label="부분 선택 (indeterminate)"
            checked={partial}
            indeterminate={partial}
            onCheckedChange={(next) => setPartial(next)}
          />
          <Checkbox label="작은 크기" size="sm" defaultChecked />
          <Checkbox label="비활성" disabled />
          <Checkbox label="비활성 + 선택됨" disabled defaultChecked />
        </div>
      </Demo>
      <Code>{`import { Checkbox } from 'linekit';

<Checkbox
  label="검수 완료"
  description="외곽 프레임 치수를 확인했습니다."
  checked={checked}
  onCheckedChange={setChecked}
/>
<Checkbox label="전체 선택" indeterminate />`}</Code>
      <PropsTable
        rows={[
          ['checked / defaultChecked', 'boolean', '—', '제어 / 비제어 선택 상태'],
          ['onCheckedChange', '(checked: boolean) => void', '—', 'Switch와 같은 콜백 형태. onChange도 함께 동작'],
          ['indeterminate', 'boolean', 'false', '부분 선택 표시 (가로 스트로크)'],
          ['label / description', 'ReactNode', '—', '라벨과 설명'],
          ['size', "'sm' | 'md'", "'md'", '크기'],
        ]}
      />
    </Section>
  );
}

function SwitchSection() {
  const [grid, setGrid] = useState(true);
  return (
    <Section
      id="switch"
      no="12"
      title="Switch"
      en="Component"
      lead="점선/직선 사각 트랙 안에서 빈 사각 썸이 이동합니다. role=&quot;switch&quot;와 aria-checked를 노출하는 버튼 기반 컴포넌트입니다."
    >
      <Demo>
        <div className="g-stack">
          <Switch
            label="세로 그리드 선 표시"
            description={grid ? '켜짐' : '꺼짐'}
            checked={grid}
            onCheckedChange={setGrid}
          />
          <Switch label="작은 크기" size="sm" defaultChecked />
          <Switch label="비활성" disabled />
          <Switch label="비활성 + 켜짐" disabled defaultChecked />
        </div>
      </Demo>
      <Code>{`import { Switch } from 'linekit';

<Switch
  label="세로 그리드 선 표시"
  checked={gridOn}
  onCheckedChange={setGridOn}
/>`}</Code>
      <PropsTable
        rows={[
          ['checked / defaultChecked', 'boolean', 'false', '제어 / 비제어 상태'],
          ['onCheckedChange', '(checked: boolean) => void', '—', '토글 콜백'],
          ['label / description', 'ReactNode', '—', '라벨과 설명 (aria-labelledby/describedby 연결)'],
          ['size', "'sm' | 'md'", "'md'", '크기'],
        ]}
      />
    </Section>
  );
}

function RadioGroupSection() {
  const [drawing, setDrawing] = useState('plan');
  const [scale, setScale] = useState('100');
  return (
    <Section
      id="radio-group"
      no="13"
      title="RadioGroup"
      en="Component"
      lead={
        <>
          네이티브 radio input 기반이라 폼 제출과 스크린리더가 그대로 동작합니다.
          방향키(<span className="g-kbd">↑</span>{' '}
          <span className="g-kbd">↓</span> <span className="g-kbd">Home</span>{' '}
          <span className="g-kbd">End</span>)로 이동하면 선택이 포커스를 따라갑니다.
        </>
      }
    >
      <Demo>
        <div className="g-grid-2">
          <RadioGroup
            label="도면 종류"
            value={drawing}
            onValueChange={setDrawing}
            helperText={`선택됨: ${drawing}`}
          >
            <Radio value="plan" label="평면도" description="A-101" />
            <Radio value="section" label="단면도" description="A-201" />
            <Radio value="detail" label="상세도" disabled description="준비 중" />
          </RadioGroup>
          <div className="g-stack">
            <RadioGroup
              label="축척 (horizontal)"
              orientation="horizontal"
              value={scale}
              onValueChange={setScale}
            >
              <Radio value="50" label="1/50" />
              <Radio value="100" label="1/100" />
              <Radio value="200" label="1/200" />
            </RadioGroup>
            <RadioGroup label="비활성 그룹" disabled defaultValue="a">
              <Radio value="a" label="선택됨" />
              <Radio value="b" label="미선택" />
            </RadioGroup>
          </div>
        </div>
      </Demo>
      <Code>{`import { Radio, RadioGroup } from 'linekit';

<RadioGroup label="도면 종류" value={drawing} onValueChange={setDrawing}>
  <Radio value="plan" label="평면도" description="A-101" />
  <Radio value="section" label="단면도" description="A-201" />
</RadioGroup>`}</Code>
      <PropsTable
        rows={[
          ['value / defaultValue', 'string', '—', '제어 / 비제어 선택값'],
          ['onValueChange', '(value: string) => void', '—', '선택 변경 콜백'],
          ['name', 'string', '자동 생성', '네이티브 input name (폼 제출용)'],
          ['orientation', "'vertical' | 'horizontal'", "'vertical'", '배치 방향'],
          ['label / helperText / error', 'ReactNode', '—', '그룹 라벨·도움말·오류 (radiogroup에 연결)'],
          ['disabled / size', "boolean / 'sm' | 'md'", "false / 'md'", '그룹 전체 비활성 / 크기'],
          ['Radio: value / label / description', 'string / ReactNode', '—', '개별 항목. disabled·size 개별 지정 가능'],
        ]}
      />
    </Section>
  );
}

function TabsSection() {
  return (
    <Section
      id="tabs"
      no="14"
      title="Tabs"
      en="Component"
      lead={
        <>
          방향키(<span className="g-kbd">←</span>{' '}
          <span className="g-kbd">→</span> <span className="g-kbd">Home</span>{' '}
          <span className="g-kbd">End</span>) 내비게이션과 roving tabindex를
          지원합니다. 초기값이 없어도 첫 번째 탭으로 키보드 진입이 가능합니다.
        </>
      }
    >
      <Demo>
        <div className="g-stack">
          {(['default', 'underline', 'dashed'] as const).map((variant) => (
            <Tabs key={variant} defaultValue="a" variant={variant}>
              <TabsList>
                <TabsTrigger value="a">{variant} · 목록</TabsTrigger>
                <TabsTrigger value="b">상세</TabsTrigger>
                <TabsTrigger value="c" disabled>
                  비활성
                </TabsTrigger>
              </TabsList>
              <TabsContent value="a">
                <p style={{ margin: '12px 0 0' }}>목록 패널 ({variant})</p>
              </TabsContent>
              <TabsContent value="b">
                <p style={{ margin: '12px 0 0' }}>상세 패널 ({variant})</p>
              </TabsContent>
            </Tabs>
          ))}
        </div>
      </Demo>
      <Code>{`import { Tabs, TabsList, TabsTrigger, TabsContent } from 'linekit';

<Tabs defaultValue="list" variant="underline">
  <TabsList>
    <TabsTrigger value="list">목록</TabsTrigger>
    <TabsTrigger value="detail">상세</TabsTrigger>
  </TabsList>
  <TabsContent value="list">…</TabsContent>
  <TabsContent value="detail">…</TabsContent>
</Tabs>`}</Code>
      <PropsTable
        rows={[
          ['value / defaultValue', 'string', "''", '제어 / 비제어 선택 탭'],
          ['onValueChange', '(value: string) => void', '—', '탭 변경 콜백'],
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Tabs 또는 TabsList에서 지정'],
          ['TabsTrigger value', 'string (필수)', '—', '탭 식별자'],
          ['TabsContent forceMount', 'boolean', 'false', '비선택 패널도 마운트 유지 (hidden 처리)'],
        ]}
      />
    </Section>
  );
}

function TableSection() {
  const [grid, setGrid] = useState(true);
  const [framed, setFramed] = useState(true);
  return (
    <Section
      id="table"
      no="15"
      title="Table"
      en="Component"
      lead="외곽 프레임(framed)과 세로 그리드 선(grid)을 토글할 수 있는 표입니다. 이 가이드의 props 표도 모두 이 컴포넌트로 그려져 있습니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Switch label="grid" checked={grid} onCheckedChange={setGrid} />
            <Switch label="framed" checked={framed} onCheckedChange={setFramed} />
          </div>
          <Table grid={grid} framed={framed}>
            <TableHeader>
              <TableRow>
                <TableHead align="center">확인</TableHead>
                <TableHead>항목</TableHead>
                <TableHead align="right">치수 (MM)</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell align="center">
                  <Checkbox defaultChecked aria-label="외곽 프레임 검수" />
                </TableCell>
                <TableCell>외곽 프레임</TableCell>
                <TableCell align="right" numeric>1,200.0</TableCell>
                <TableCell><Badge variant="soft">완료</Badge></TableCell>
              </TableRow>
              <TableRow dashed>
                <TableCell align="center">
                  <Checkbox aria-label="내부 칸막이 검수" />
                </TableCell>
                <TableCell>내부 칸막이 (dashed 행)</TableCell>
                <TableCell align="right" numeric>840.5</TableCell>
                <TableCell><Badge variant="dashed">검토 중</Badge></TableCell>
              </TableRow>
              <TableRow muted>
                <TableCell align="center">
                  <Checkbox disabled aria-label="폐기 항목" />
                </TableCell>
                <TableCell>폐기 항목 (muted 행)</TableCell>
                <TableCell align="right" numeric>—</TableCell>
                <TableCell><Badge strikethrough>폐기</Badge></TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>합계</TableCell>
                <TableCell align="right" numeric>2,040.5</TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
          <Table>
            <TableBody>
              <TableEmpty colSpan={3} />
            </TableBody>
          </Table>
        </div>
      </Demo>
      <Code>{`import {
  Table, TableHeader, TableBody, TableRow,
  TableHead, TableCell, TableEmpty,
} from 'linekit';

<Table grid>
  <TableHeader>
    <TableRow>
      <TableHead>항목</TableHead>
      <TableHead align="right">치수 (MM)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow dashed>
      <TableCell>내부 칸막이</TableCell>
      <TableCell align="right" numeric>840.5</TableCell>
    </TableRow>
  </TableBody>
</Table>`}</Code>
      <PropsTable
        rows={[
          ['framed', 'boolean', 'true', '각진 외곽 프레임 박스로 감쌈'],
          ['grid', 'boolean', 'false', '열 사이 세로 헤어라인'],
          ['TableRow muted / dashed', 'boolean', 'false', '옅은 행 / 점선 구분 행'],
          ['TableHead·Cell align', "'left' | 'center' | 'right'", "'left'", '셀 정렬'],
          ['TableHead·Cell numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
          ['TableEmpty colSpan', 'number (필수)', '—', '빈 상태 행. 기본 문구 "표시할 항목이 없습니다."'],
          ['슬롯', 'TableHeader / TableBody / TableFooter / TableCaption', '—', '시맨틱 표 구조 그대로'],
        ]}
      />
    </Section>
  );
}

function ModalSection() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  return (
    <Section
      id="modal"
      no="16"
      title="Modal"
      en="Component"
      lead="화이트 반투명 베일 위에 이중 외곽선 박스가 뜹니다. document.body로 포털되어 조상의 transform에 영향받지 않고, 포커스 트랩·Esc 닫기·포커스 복원을 제공합니다."
    >
      <Demo>
        <div className="g-row">
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <Button
              key={s}
              variant={s === 'md' ? 'primary' : 'secondary'}
              onClick={() => {
                setSize(s);
                setOpen(true);
              }}
            >
              {s} 모달 열기
            </Button>
          ))}
        </div>
      </Demo>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size}
        eyebrow={`MODAL · ${size.toUpperCase()}`}
        title="도면 승인"
        description="승인하면 현재 리비전이 확정됩니다."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={() => setOpen(false)}>승인</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Esc 키, 오버레이 클릭, 닫기 버튼으로 닫을 수 있습니다. Tab 키는 모달
          안에서만 순환합니다.
        </p>
      </Modal>
      <Code>{`import { Modal, Button } from 'linekit';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>열기</Button>
<Modal
  open={open}
  onClose={() => setOpen(false)}
  eyebrow="MODAL"
  title="도면 승인"
  description="승인하면 현재 리비전이 확정됩니다."
  footer={<Button onClick={() => setOpen(false)}>승인</Button>}
>
  본문 내용
</Modal>`}</Code>
      <PropsTable
        rows={[
          ['open / onClose', 'boolean / () => void', '—', '열림 상태와 닫기 콜백 (필수)'],
          ['title / eyebrow / description', 'ReactNode', '—', '헤더 구성. title은 aria-labelledby로 연결'],
          ['aria-label', 'string', '—', 'title이 없을 때 다이얼로그 이름'],
          ['footer', 'ReactNode', '—', '하단 액션 영역'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '패널 너비'],
          ['showCloseButton', 'boolean', 'true', '닫기 버튼 표시'],
          ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', '오버레이 클릭·Esc 닫기 허용'],
          ['disableClose', 'boolean', 'false', '모든 닫기 경로 비활성'],
          ['closeLabel', 'string', "'닫기'", '닫기 버튼 aria-label'],
        ]}
      />
    </Section>
  );
}

function ToastSection() {
  const { toast } = useToast();
  const variants = ['default', 'strong', 'dashed', 'soft', 'double'] as const;
  return (
    <Section
      id="toast"
      no="17"
      title="Toast"
      en="Component"
      lead="ToastProvider와 useToast 훅으로 띄우는 알림입니다. 상시 라이브 영역이 스크린리더에 알리고, 호버·포커스 중에는 자동 닫힘 타이머가 멈춥니다. strong/double 변형은 assertive로 공지됩니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            {variants.map((variant) => (
              <Button
                key={variant}
                variant="secondary"
                onClick={() =>
                  toast({
                    title: `variant="${variant}"`,
                    message: '토스트 메시지입니다.',
                    variant,
                  })
                }
              >
                {variant} 토스트
              </Button>
            ))}
            <Button
              variant="dashed"
              onClick={() =>
                toast({
                  title: '지속 토스트',
                  message: 'duration: 0이면 자동으로 닫히지 않습니다.',
                  duration: 0,
                })
              }
            >
              duration 0
            </Button>
          </div>
          <Divider variant="dashed" label="STANDALONE" />
          <div className="g-stack" style={{ maxWidth: 420 }}>
            <Toast title="단독 Toast" message="Provider 없이 직접 렌더링한 모습입니다." />
            <Toast variant="double" title="긴급" message="double 변형은 assertive로 공지됩니다." />
          </div>
        </div>
      </Demo>
      <Code>{`import { ToastProvider, useToast } from 'linekit';

// 앱 루트
<ToastProvider position="bottom-right">
  <App />
</ToastProvider>

// 사용처
const { toast } = useToast();
toast({ title: '저장됨', message: '도면이 저장되었습니다.' });
toast({ message: '긴급 알림', variant: 'double', duration: 0 });`}</Code>
      <PropsTable
        rows={[
          ['ToastProvider position', "'bottom-center' | 'bottom-right' | 'top-center' | 'top-right'", "'bottom-center'", '토스트 위치'],
          ['ToastProvider defaultDuration', 'number', '3200', '기본 자동 닫힘 시간(ms)'],
          ['ToastProvider maxToasts', 'number', '4', '동시 표시 최대 개수'],
          ['toast(options | string)', '(ToastOptions | string) => string', '—', '토스트 id 반환. dismiss(id) / clear() 제공'],
          ['options.variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
          ['options.duration', 'number', '3200', '0이면 지속. 호버·포커스 시 타이머 정지'],
          ['options.title / message / action', 'ReactNode', '—', '제목·본문·액션 슬롯'],
        ]}
      />
    </Section>
  );
}

function AlertSection() {
  const [showDismissible, setShowDismissible] = useState(true);
  const variants = ['default', 'strong', 'dashed', 'soft', 'double'] as const;
  const icon = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      <rect x="2.5" y="2.5" width="11" height="11" />
      <path d="M8 5v4M8 11.5v.01" />
    </svg>
  );
  return (
    <Section
      id="alert"
      no="18"
      title="Alert"
      en="Component"
      lead="페이지 안에 고정되는 인라인 알림입니다. 긴급도는 색이 아니라 선의 종류로 표현합니다. strong/double은 role=&quot;alert&quot;, 나머지는 role=&quot;status&quot;로 공지되며 role=&quot;note&quot;로 정적 주석으로도 쓸 수 있습니다."
    >
      <Demo>
        <div className="g-stack">
          {variants.map((variant) => (
            <Alert
              key={variant}
              variant={variant}
              icon={icon}
              title={`variant="${variant}"`}
              description="선의 종류만으로 위계를 만드는 알림입니다."
            />
          ))}
          {showDismissible ? (
            <Alert
              title="닫을 수 있는 알림"
              description="dismissible이면 닫기 버튼이 생기고, 닫으면 스스로 사라집니다."
              dismissible
              onClose={() => setShowDismissible(false)}
            />
          ) : (
            <Button variant="dashed" onClick={() => setShowDismissible(true)}>
              알림 다시 보기
            </Button>
          )}
        </div>
      </Demo>
      <Code>{`import { Alert } from 'linekit';

<Alert title="공지" description="도면이 갱신되었습니다." />
<Alert variant="double" title="긴급" dismissible onClose={...}>
  본문은 children으로도 넣을 수 있습니다.
</Alert>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
          ['title / description', 'ReactNode', '—', '제목·본문. description이 없으면 children 사용'],
          ['icon', 'ReactNode', '—', '왼쪽 아이콘 슬롯 (장식, aria-hidden)'],
          ['dismissible / onClose', 'boolean / () => void', 'false', '닫기 버튼 표시, 닫을 때 콜백'],
          ['role', "'alert' | 'status' | 'note'", 'variant 따라 자동', '라이브 영역 의미. note는 공지 없음'],
        ]}
      />
    </Section>
  );
}

function TooltipSection() {
  return (
    <Section
      id="tooltip"
      no="19"
      title="Tooltip"
      en="Component"
      lead="호버와 키보드 포커스 모두에서 열리는 선 박스 툴팁입니다. Esc로 닫히고, 열려 있는 동안 트리거의 aria-describedby로 연결됩니다. 포털 없이 absolute로 배치됩니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row" style={{ padding: '2.5rem 3rem' }}>
            <Tooltip content="위쪽 툴팁입니다" delay={0}>
              <Button variant="secondary">top</Button>
            </Tooltip>
            <Tooltip content="아래쪽 툴팁입니다" placement="bottom" delay={0}>
              <Button variant="secondary">bottom</Button>
            </Tooltip>
            <Tooltip content="왼쪽 툴팁입니다" placement="left" delay={0}>
              <Button variant="secondary">left</Button>
            </Tooltip>
            <Tooltip content="오른쪽 툴팁입니다" placement="right" delay={0}>
              <Button variant="secondary">right</Button>
            </Tooltip>
          </div>
          <p className="g-note">Tab으로 버튼에 포커스한 뒤 Esc를 눌러 보세요. 기본 delay는 300ms입니다.</p>
        </div>
      </Demo>
      <Code>{`import { Button, Tooltip } from 'linekit';

<Tooltip content="저장 (Ctrl+S)" placement="top" delay={300}>
  <Button>저장</Button>
</Tooltip>`}</Code>
      <PropsTable
        rows={[
          ['content', 'ReactNode', '—', '툴팁 본문 (role="tooltip")'],
          ['placement', "'top' | 'bottom' | 'left' | 'right'", "'top'", '표시 방향'],
          ['delay', 'number', '300', '호버·포커스 후 표시까지의 지연(ms)'],
          ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', '제어/비제어 열림 상태'],
          ['children', 'ReactElement', '—', '트리거. aria-describedby가 자동 연결됨'],
        ]}
      />
    </Section>
  );
}

function PaginationSection() {
  const [page, setPage] = useState(6);
  const [smallPage, setSmallPage] = useState(2);
  return (
    <Section
      id="pagination"
      no="20"
      title="Pagination"
      en="Component"
      lead="페이지 탐색입니다. 현재 페이지는 채움이 아니라 이중선과 굵은 숫자로 표시하고 aria-current=&quot;page&quot;를 노출합니다. 먼 페이지는 점선 줄임표로 접힙니다."
    >
      <Demo>
        <div className="g-stack">
          <Pagination page={page} totalPages={20} onPageChange={setPage} />
          <p className="g-note">현재 {page} / 20 페이지</p>
          <Pagination
            page={smallPage}
            totalPages={5}
            onPageChange={setSmallPage}
            size="sm"
          />
          <Pagination page={1} totalPages={10} onPageChange={() => undefined} disabled />
        </div>
      </Demo>
      <Code>{`import { Pagination } from 'linekit';

<Pagination page={page} totalPages={20} onPageChange={setPage} />
<Pagination page={page} totalPages={5} onPageChange={setPage} size="sm" />`}</Code>
      <PropsTable
        rows={[
          ['page / totalPages', 'number', '—', '현재 페이지(1부터)와 전체 페이지 수'],
          ['onPageChange', '(page: number) => void', '—', '페이지 변경 콜백'],
          ['siblingCount / boundaryCount', 'number', '1 / 1', '현재 페이지 양옆·양끝에 고정 표시할 개수'],
          ['size', "'sm' | 'md'", "'md'", '셀 크기'],
          ['disabled / showPrevNext', 'boolean', 'false / true', '전체 비활성, 이전·다음 버튼 표시'],
          ['prevLabel / nextLabel / ariaLabel', 'string', '이전/다음 페이지, 페이지 탐색', '접근성 라벨'],
        ]}
      />
    </Section>
  );
}

function DividerSection() {
  return (
    <Section
      id="divider"
      no="21"
      title="Divider"
      en="Component"
      lead="섹션을 나누는 선입니다. 인라인 라벨을 얹거나 세로 방향으로 쓸 수 있으며 role=&quot;separator&quot;를 노출합니다."
    >
      <Demo>
        <div className="g-stack">
          <Divider variant="default" spacing="none" />
          <Divider variant="dashed" spacing="none" label="SECTION 01" />
          <Divider variant="dotted" spacing="none" />
          <Divider variant="double" spacing="none" />
          <Divider variant="soft" spacing="none" />
          <div className="g-row" style={{ height: 56 }}>
            <span>왼쪽</span>
            <Divider orientation="vertical" spacing="sm" />
            <span>가운데</span>
            <Divider orientation="vertical" variant="dashed" spacing="sm" />
            <span>오른쪽</span>
          </div>
        </div>
      </Demo>
      <Code>{`import { Divider } from 'linekit';

<Divider variant="dashed" label="SECTION 01" />
<Divider orientation="vertical" spacing="sm" />`}</Code>
      <PropsTable
        rows={[
          ['orientation', "'horizontal' | 'vertical'", "'horizontal'", '방향'],
          ['variant', "'default' | 'dashed' | 'dotted' | 'double' | 'soft'", "'default'", '선의 종류'],
          ['spacing', "'none' | 'sm' | 'md' | 'lg'", "'md'", '선 주변 여백'],
          ['label', 'ReactNode', '—', '가로 구분선 인라인 라벨'],
        ]}
      />
    </Section>
  );
}

function SkeletonSection() {
  return (
    <Section
      id="skeleton"
      no="22"
      title="Skeleton"
      en="Component"
      lead="로딩 중 자리를 점선 프레임으로 표시합니다. aria-hidden으로 스크린리더에서는 숨겨집니다."
    >
      <Demo>
        <div className="g-grid-2">
          <div className="g-stack">
            <Skeleton variant="default" height={96} />
            <Skeleton variant="text" />
            <Skeleton variant="rule" />
          </div>
          <Skeleton lines={4} />
        </div>
      </Demo>
      <Code>{`import { Skeleton } from 'linekit';

<Skeleton height={96} />
<Skeleton variant="text" width="60%" />
<Skeleton lines={4} />`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'text' | 'rule'", "'default'", '박스 / 텍스트 줄 / 가로선 형태'],
          ['width / height', 'CSSProperties width/height', '—', '크기 지정'],
          ['lines', 'number', '—', '2 이상이면 점선 줄 스택 (마지막 줄 72% 너비)'],
        ]}
      />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* App shell: sidebar + single-page scroll with hash anchors           */
/* ------------------------------------------------------------------ */

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(() => {
    const id = window.location.hash.replace('#', '');
    return ALL_IDS.includes(id) ? id : '';
  });

  // Scrollspy: highlight the section currently crossing the upper viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    for (const id of ALL_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Deep link: scroll to the hash target once on load (hash anchors keep
  // refresh/share working on GitHub Pages without a router).
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (id && ALL_IDS.includes(id)) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="g-layout">
      <div className="g-topbar">
        <a className="g-topbar-brand" href="#top">
          linekit
        </a>
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={navOpen}
          aria-controls="guide-nav"
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? '메뉴 닫기' : '메뉴'}
        </Button>
      </div>

      {navOpen && (
        <button
          type="button"
          className="g-scrim"
          aria-label="메뉴 닫기"
          onClick={() => setNavOpen(false)}
        />
      )}

      <aside className={`g-sidebar${navOpen ? ' is-open' : ''}`}>
        <a className="g-brand" href="#top" onClick={() => setNavOpen(false)}>
          <span className="g-brand-name">linekit</span>
        </a>
        <p className="g-brand-sub">
          White + Red 두 컬러
          <br />
          React 컴포넌트 라이브러리
        </p>
        <nav id="guide-nav" className="g-nav" aria-label="가이드 목차">
          {NAV.map((group) => (
            <div key={group.title} className="g-nav-group">
              <div className="g-nav-group-title">{group.title}</div>
              {group.items.map((item) => {
                const counter = ALL_IDS.indexOf(item.id) + 1;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={activeId === item.id ? 'is-active' : undefined}
                    aria-current={activeId === item.id ? 'true' : undefined}
                    onClick={() => setNavOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className="g-nav-no">
                      {String(counter).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <main className="g-main" id="top">
        <div className="g-hero">
          <p className="g-hero-eyebrow">Two-Color Line Design System</p>
          <h1>
            흰 종이 위에,
            <br />
            붉은 선만으로.
          </h1>
          <p>
            linekit은 화이트 배경 위에 레드 직선·점선·이중선·각진 박스 라인만으로
            구성하는 엄격한 두 컬러 디자인 시스템이자, 런타임 의존성 0개의 React
            컴포넌트 라이브러리입니다. 이 가이드의 모든 예제는 실제 컴포넌트로
            렌더링됩니다.
          </p>
          <div className="g-hero-meta">
            <Badge variant="double" marker numeric>v0.1.0</Badge>
            <Badge variant="dashed">컴포넌트 18종</Badge>
            <Badge>의존성 0개</Badge>
            <Badge>React ≥ 18</Badge>
            <Badge variant="soft">MIT</Badge>
          </div>
        </div>

        <GettingStarted />
        <Principles />
        <Tokens />
        <Accessibility />
        <ButtonSection />
        <CardSection />
        <BadgeSection />
        <InputSection />
        <SelectSection />
        <TextareaSection />
        <CheckboxSection />
        <SwitchSection />
        <RadioGroupSection />
        <TabsSection />
        <TableSection />
        <ModalSection />
        <ToastSection />
        <AlertSection />
        <TooltipSection />
        <PaginationSection />
        <DividerSection />
        <SkeletonSection />

        <footer className="g-footer">
          <span>LINEKIT — WHITE + RED</span>
          <span>
            <a href="https://github.com/y8nju/linekit">GitHub</a> · MIT License
          </span>
        </footer>
      </main>
    </div>
  );
}
