import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Accordion,
  Avatar,
  AvatarGroup,
  Empty,
  InputNumber,
  Kbd,
  Rate,
  Segmented,
  Statistic,
  Steps,
  Tag,
  Timeline,
  AccordionItem,
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  Breadcrumb,
  Checkbox,
  Divider,
  Drawer,
  DropdownMenu,
  Input,
  Modal,
  Pagination,
  Popover,
  Progress,
  Radio,
  RadioGroup,
  Select,
  Skeleton,
  Slider,
  Spinner,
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
  Textarea,
  Toast,
  Tooltip,
  useToast,
} from 'linekit';
import { Code, CommandBlock } from '../components/Section';
import { useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  heroEyebrow: string;
  heroTitle: ReactNode;
  heroLead: string;
  ctaStart: string;
  ctaComponents: string;
  badgeComponents: string;
  badgeDeps: string;
  linesAria: string;
  /** [label, sub-label] pairs, aligned by index with LINE_VARIANTS. */
  lineTypes: [string, string][];
  installTitle: string;
  installSubtitle: string;
  installNote: ReactNode;
  principlesTitle: string;
  principlesSubtitle: string;
  principles: [string, string][];
  principlesNote: ReactNode;
  previewTitle: string;
  previewSubtitle: string;
  previewLead: string;
  tileCardTitle: string;
  tileCardDesc: string;
  tileInputLabel: string;
  tileInputPlaceholder: string;
  tileSelectLabel: string;
  tileSelectPlaceholder: string;
  tileSelectPlan: string;
  tileSelectElevation: string;
  tileTextareaLabel: string;
  tileTextareaPlaceholder: string;
  tileCheckboxDone: string;
  tileCheckboxPartial: string;
  tileSwitchLabel: string;
  tileRadioLabel: string;
  tileRadioPlan: string;
  tileRadioSection: string;
  tileTabList: string;
  tileTabDetail: string;
  tileTabListPanel: string;
  tileTabDetailPanel: string;
  tileTableItem: string;
  tileTableDimension: string;
  tileTableFrame: string;
  tileTablePartition: string;
  tileModalOpen: string;
  tileModalTitle: string;
  tileModalDesc: string;
  tileModalCancel: string;
  tileModalApprove: string;
  tileModalBody: string;
  tileToastTitle: string;
  tileToastMessage: string;
  tileToastButton: string;
  tileToastNotifyTitle: string;
  tileToastNotifyMessage: string;
  tileAlertTitle: string;
  tileAlertDesc: string;
  tileTooltipContent: string;
  tileTooltipButton: string;
  tileModalCloseLabel: string;
  tileToastCloseLabel: string;
  tilePaginationPrevLabel: string;
  tilePaginationNextLabel: string;
  tilePaginationAriaLabel: string;
  tilePaginationPageLabel: (page: number) => string;
  tileAccordionTitle: string;
  tileAccordionBody: string;
  tileBreadcrumbHome: string;
  tileBreadcrumbCurrent: string;
  tileBreadcrumbAriaLabel: string;
  tileProgressLabel: string;
  tileSpinnerLabel: string;
  tileDrawerOpen: string;
  tileDividerLabel: string;
  tileDrawerTitle: string;
  tileDrawerBody: string;
  tileDrawerCloseLabel: string;
  tileDropdownButton: string;
  tileDropdownEdit: string;
  tileDropdownDuplicate: string;
  tileDropdownDelete: string;
  tilePopoverButton: string;
  tilePopoverTitle: string;
  tilePopoverBody: string;
  tileSliderLabel: string;
  tileAvatarName: string;
  tileAvatarStatusLabel: string;
  tileAvatarOverflowLabel: (count: number) => string;
  tileEmptyTitle: string;
  tileInputNumberLabel: string;
  tileInputNumberDecrementLabel: string;
  tileInputNumberIncrementLabel: string;
  tileRateLabel: string;
  tileSegmentedLabel: string;
  tileSegmentedPlan: string;
  tileSegmentedSection: string;
  tileStatisticLabel: string;
  tileStatisticDeltaAriaLabel: string;
  tileSteps: [string, string, string];
  tileStepsAriaLabel: string;
  tileTagLabel: string;
  tileTimeline: [string, string];
  tileTimelineAriaLabel: string;
  ctaTitle: string;
  ctaLead: string;
  ctaTokens: string;
}> = {
  ko: {
    heroEyebrow: 'Two-Color Line Design System',
    heroTitle: (
      <>
        흰 종이 위에,
        <br />
        <span className="g-landing-h1-line">붉은 선</span>만으로.
      </>
    ),
    heroLead:
      'linekit은 화이트 배경 위에 레드 직선·점선·이중선·각진 박스 라인만으로 구성하는 엄격한 두 컬러 디자인 시스템이자, 런타임 의존성 0개의 React 컴포넌트 라이브러리입니다. 아래 미리보기는 전부 실제 컴포넌트로 렌더링됩니다.',
    ctaStart: '시작하기 →',
    ctaComponents: '컴포넌트 36종 보기',
    badgeComponents: '컴포넌트 36종',
    badgeDeps: '의존성 0개',
    linesAria: '선의 종류',
    lineTypes: [
      ['실선', 'SOLID'],
      ['점선', 'DASHED'],
      ['점', 'DOTTED'],
      ['이중선', 'DOUBLE'],
      ['연한 선', 'SOFT'],
    ],
    installTitle: '설치는 한 줄',
    installSubtitle: 'Getting Started',
    installNote: (
      <>
        순수 CSS 변수 토큰과 컴포넌트 CSS만으로 동작해 Tailwind 없이 바로 쓸 수
        있습니다. 자세한 단계는 <Link to="/getting-started">시작하기</Link>에서
        확인하세요.
      </>
    ),
    principlesTitle: '네 가지 원칙',
    principlesSubtitle: 'Principles',
    principles: [
      ['두 컬러만', '화이트와 레드 계열뿐. 다크에서는 니어블랙 캔버스에 밝은 레드. 회색 텍스트는 없습니다.'],
      ['선과 각진 박스', '채움·사진·그라데이션 없이 직선, 점선, 이중선으로 위계를 만듭니다.'],
      ['모서리는 0px', '모든 컴포넌트의 border-radius는 0으로 고정됩니다.'],
      ['위계는 선의 종류로', '강조는 색이 아니라 선 굵기와 종류로 표현합니다.'],
    ],
    principlesNote: (
      <>
        다섯 번째 규칙까지 전체 설명은{' '}
        <Link to="/principles">디자인 원칙</Link>에 있습니다.
      </>
    ),
    previewTitle: '컴포넌트 미리보기',
    previewSubtitle: 'Components',
    previewLead:
      '타일 제목을 누르면 각 컴포넌트의 데모·props 표 페이지로 이동합니다. 미리보기 자체도 실제로 조작할 수 있습니다.',
    tileCardTitle: '평면도',
    tileCardDesc: '이중선 외곽의 각진 박스 카드입니다.',
    tileInputLabel: '도면명',
    tileInputPlaceholder: '예: A-101 평면도',
    tileSelectLabel: '도면 선택',
    tileSelectPlaceholder: '도면을 고르세요',
    tileSelectPlan: 'A-101 평면도',
    tileSelectElevation: 'A-201 입면도',
    tileTextareaLabel: '검수 메모',
    tileTextareaPlaceholder: '메모를 입력하세요',
    tileCheckboxDone: '검수 완료',
    tileCheckboxPartial: '부분 선택',
    tileSwitchLabel: '그리드 선 표시',
    tileRadioLabel: '도면 종류',
    tileRadioPlan: '평면도',
    tileRadioSection: '단면도',
    tileTabList: '목록',
    tileTabDetail: '상세',
    tileTabListPanel: '목록 패널입니다.',
    tileTabDetailPanel: '상세 패널입니다.',
    tileTableItem: '항목',
    tileTableDimension: '치수 (MM)',
    tileTableFrame: '외곽 프레임',
    tileTablePartition: '내부 칸막이',
    tileModalOpen: '모달 열기',
    tileModalTitle: '도면 승인',
    tileModalDesc: '승인하면 현재 리비전이 확정됩니다.',
    tileModalCancel: '취소',
    tileModalApprove: '승인',
    tileModalBody: '포털·포커스 트랩·Esc 닫기를 제공합니다.',
    tileToastTitle: '저장 완료',
    tileToastMessage: '리비전이 확정되었습니다.',
    tileToastButton: '토스트 띄우기',
    tileToastNotifyTitle: '알림',
    tileToastNotifyMessage: '토스트 메시지입니다.',
    tileAlertTitle: '치수 확인 필요',
    tileAlertDesc: '긴급도는 선의 종류로 표현합니다.',
    tileTooltipContent: '호버와 포커스 모두 표시됩니다',
    tileTooltipButton: '올려보세요',
    tileModalCloseLabel: '닫기',
    tileToastCloseLabel: '알림 닫기',
    tilePaginationPrevLabel: '이전 페이지',
    tilePaginationNextLabel: '다음 페이지',
    tilePaginationAriaLabel: '페이지 탐색',
    tilePaginationPageLabel: (page) => `${page} 페이지`,
    tileAccordionTitle: '치수 기준',
    tileAccordionBody: '모든 치수는 밀리미터 단위입니다.',
    tileBreadcrumbHome: '도면',
    tileBreadcrumbCurrent: 'A-101 평면도',
    tileBreadcrumbAriaLabel: '이동 경로',
    tileProgressLabel: '검수 진행률',
    tileSpinnerLabel: '불러오는 중',
    tileDrawerOpen: '드로어 열기',
    tileDividerLabel: '섹션',
    tileDrawerTitle: '도면 정보',
    tileDrawerBody: '측면에서 열리는 패널입니다.',
    tileDrawerCloseLabel: '닫기',
    tileDropdownButton: '작업',
    tileDropdownEdit: '수정',
    tileDropdownDuplicate: '복제',
    tileDropdownDelete: '삭제',
    tilePopoverButton: '정보 보기',
    tilePopoverTitle: '리비전 정보',
    tilePopoverBody: '현재 리비전은 R3입니다.',
    tileSliderLabel: '선 굵기',
    tileAvatarName: '최윤주',
    tileAvatarStatusLabel: '온라인',
    tileAvatarOverflowLabel: (count) => `${count}명 더 있음`,
    tileEmptyTitle: '도면이 없습니다',
    tileInputNumberLabel: '수량',
    tileInputNumberDecrementLabel: '값 감소',
    tileInputNumberIncrementLabel: '값 증가',
    tileRateLabel: '검수 평점',
    tileSegmentedLabel: '보기 방식',
    tileSegmentedPlan: '평면도',
    tileSegmentedSection: '단면도',
    tileStatisticLabel: '검수 완료',
    tileStatisticDeltaAriaLabel: '증가 +12.4%',
    tileSteps: ['작성', '검수', '승인'],
    tileStepsAriaLabel: '단계',
    tileTagLabel: '구조',
    tileTimeline: ['리비전 확정', '검수 요청'],
    tileTimelineAriaLabel: '타임라인',
    ctaTitle: '선 하나로 시작하세요.',
    ctaLead: '설치부터 첫 컴포넌트까지, 시작하기 페이지에서 순서대로 안내합니다.',
    ctaTokens: '디자인 토큰',
  },
  en: {
    heroEyebrow: '두 컬러 선 디자인 시스템',
    heroTitle: (
      <>
        On white paper,
        <br />
        <span className="g-landing-h1-line">red lines</span> only.
      </>
    ),
    heroLead:
      'linekit is a strict two-color design system built only from red solid, dashed, and double lines and sharp box outlines on a white background — and a React component library with zero runtime dependencies. Every preview below is rendered with the real components.',
    ctaStart: 'Get started →',
    ctaComponents: 'Browse 36 components',
    badgeComponents: '36 components',
    badgeDeps: 'Zero dependencies',
    linesAria: 'Line types',
    lineTypes: [
      ['Solid', '실선'],
      ['Dashed', '점선'],
      ['Dotted', '점'],
      ['Double', '이중선'],
      ['Soft', '연한 선'],
    ],
    installTitle: 'Install in one line',
    installSubtitle: '시작하기',
    installNote: (
      <>
        It runs on pure CSS variable tokens and component CSS, so you can use
        it right away without Tailwind. See{' '}
        <Link to="/getting-started">Getting Started</Link> for the full steps.
      </>
    ),
    principlesTitle: 'Four principles',
    principlesSubtitle: '디자인 원칙',
    principles: [
      ['Two colors only', 'White and the red family, nothing else — near-black canvas with a brighter red in dark mode. No gray text.'],
      ['Lines and sharp boxes', 'Hierarchy from solid, dashed, and double lines — no fills, photos, or gradients.'],
      ['Corners are 0px', 'Every component has its border-radius fixed at 0.'],
      ['Hierarchy by line type', 'Emphasis is expressed through line weight and type, not color.'],
    ],
    principlesNote: (
      <>
        The full explanation, including the fifth rule, is in{' '}
        <Link to="/principles">Design Principles</Link>.
      </>
    ),
    previewTitle: 'Component preview',
    previewSubtitle: '컴포넌트',
    previewLead:
      'Click a tile title to open that component’s demo and props table. The previews themselves are fully interactive.',
    tileCardTitle: 'Floor plan',
    tileCardDesc: 'A sharp box card with a double-line outline.',
    tileInputLabel: 'Drawing name',
    tileInputPlaceholder: 'e.g. A-101 floor plan',
    tileSelectLabel: 'Select a drawing',
    tileSelectPlaceholder: 'Choose a drawing',
    tileSelectPlan: 'A-101 Floor plan',
    tileSelectElevation: 'A-201 Elevation',
    tileTextareaLabel: 'Review note',
    tileTextareaPlaceholder: 'Enter a note',
    tileCheckboxDone: 'Review complete',
    tileCheckboxPartial: 'Partially selected',
    tileSwitchLabel: 'Show grid lines',
    tileRadioLabel: 'Drawing type',
    tileRadioPlan: 'Floor plan',
    tileRadioSection: 'Section',
    tileTabList: 'List',
    tileTabDetail: 'Detail',
    tileTabListPanel: 'This is the list panel.',
    tileTabDetailPanel: 'This is the detail panel.',
    tileTableItem: 'Item',
    tileTableDimension: 'Dimension (MM)',
    tileTableFrame: 'Outer frame',
    tileTablePartition: 'Inner partition',
    tileModalOpen: 'Open modal',
    tileModalTitle: 'Approve drawing',
    tileModalDesc: 'Approving locks in the current revision.',
    tileModalCancel: 'Cancel',
    tileModalApprove: 'Approve',
    tileModalBody: 'Provides a portal, a focus trap, and Esc to close.',
    tileToastTitle: 'Saved',
    tileToastMessage: 'The revision has been locked in.',
    tileToastButton: 'Show a toast',
    tileToastNotifyTitle: 'Notification',
    tileToastNotifyMessage: 'This is a toast message.',
    tileAlertTitle: 'Dimensions need checking',
    tileAlertDesc: 'Urgency is expressed by line type.',
    tileTooltipContent: 'Shown on both hover and focus',
    tileTooltipButton: 'Hover here',
    tileModalCloseLabel: 'Close',
    tileToastCloseLabel: 'Dismiss notification',
    tilePaginationPrevLabel: 'Previous page',
    tilePaginationNextLabel: 'Next page',
    tilePaginationAriaLabel: 'Page navigation',
    tilePaginationPageLabel: (page) => `Page ${page}`,
    tileAccordionTitle: 'Dimension standard',
    tileAccordionBody: 'All dimensions are in millimeters.',
    tileBreadcrumbHome: 'Drawings',
    tileBreadcrumbCurrent: 'A-101 Floor plan',
    tileBreadcrumbAriaLabel: 'Breadcrumb',
    tileProgressLabel: 'Review progress',
    tileSpinnerLabel: 'Loading',
    tileDrawerOpen: 'Open drawer',
    tileDividerLabel: 'SECTION',
    tileDrawerTitle: 'Drawing info',
    tileDrawerBody: 'A panel that slides in from the side.',
    tileDrawerCloseLabel: 'Close',
    tileDropdownButton: 'Actions',
    tileDropdownEdit: 'Edit',
    tileDropdownDuplicate: 'Duplicate',
    tileDropdownDelete: 'Delete',
    tilePopoverButton: 'View info',
    tilePopoverTitle: 'Revision info',
    tilePopoverBody: 'The current revision is R3.',
    tileSliderLabel: 'Line weight',
    tileAvatarName: 'Ada Lovelace',
    tileAvatarStatusLabel: 'online',
    tileAvatarOverflowLabel: (count) => `${count} more people`,
    tileEmptyTitle: 'No drawings yet',
    tileInputNumberLabel: 'Quantity',
    tileInputNumberDecrementLabel: 'Decrease value',
    tileInputNumberIncrementLabel: 'Increase value',
    tileRateLabel: 'Review rating',
    tileSegmentedLabel: 'View mode',
    tileSegmentedPlan: 'Plan',
    tileSegmentedSection: 'Section',
    tileStatisticLabel: 'Reviews done',
    tileStatisticDeltaAriaLabel: 'Increase +12.4%',
    tileSteps: ['Draft', 'Review', 'Approve'],
    tileStepsAriaLabel: 'Steps',
    tileTagLabel: 'Structure',
    tileTimeline: ['Revision locked', 'Review requested'],
    tileTimelineAriaLabel: 'Timeline',
    ctaTitle: 'Start with a single line.',
    ctaLead:
      'From installation to your first component, the Getting Started page walks you through it step by step.',
    ctaTokens: 'Design tokens',
  },
};

/** One preview tile: header links to the component page, body is live. */
function Tile({
  name,
  path,
  no,
  children,
}: {
  name: string;
  path: string;
  no: string;
  children: ReactNode;
}) {
  return (
    <div className="g-tile">
      <Link to={path} className="g-tile-head">
        <span className="g-tile-no">{no}</span>
        <span className="g-tile-name">{name}</span>
        <span className="g-tile-arrow" aria-hidden="true">
          →
        </span>
      </Link>
      <div className="g-tile-body">{children}</div>
    </div>
  );
}

const LINE_VARIANTS = ['default', 'dashed', 'dotted', 'double', 'soft'] as const;

export function Home() {
  const t = useStrings(STRINGS);
  const { toast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(40);
  const [page, setPage] = useState(3);
  const [checked, setChecked] = useState(true);
  const [gridOn, setGridOn] = useState(true);

  return (
    <div className="g-landing">
      {/* ---------------------------------------------------------- Hero */}
      <section className="g-landing-hero">
        <div className="g-landing-hero-top">
          <p className="g-hero-eyebrow">{t.heroEyebrow}</p>
          <span className="g-landing-coord" aria-hidden="true">
            X 0.00 / Y 0.00 — SCALE 1:1
          </span>
        </div>
        <h1>{t.heroTitle}</h1>
        <p className="g-landing-lead">{t.heroLead}</p>
        <div className="g-landing-cta">
          <Link to="/getting-started" className="g-landing-cta-link">
            <Button size="lg">{t.ctaStart}</Button>
          </Link>
          <Link to="/components/button" className="g-landing-cta-link">
            <Button size="lg" variant="dashed">
              {t.ctaComponents}
            </Button>
          </Link>
        </div>
        <div className="g-hero-meta">
          <Badge variant="double" marker numeric>
            v0.1.0
          </Badge>
          <Badge variant="dashed">{t.badgeComponents}</Badge>
          <Badge>{t.badgeDeps}</Badge>
          <Badge>React ≥ 18</Badge>
          <Badge variant="soft">MIT</Badge>
        </div>

        {/* Line-type showcase */}
        <div className="g-landing-lines" aria-label={t.linesAria}>
          {LINE_VARIANTS.map((variant, i) => (
            <div key={variant} className="g-landing-line">
              <span className="g-landing-line-label">
                {t.lineTypes[i][0]} <span>{t.lineTypes[i][1]}</span>
              </span>
              <Divider variant={variant} spacing="none" />
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- Install */}
      <section className="g-landing-block">
        <div className="g-section-head">
          <span className="g-section-no">INSTALL</span>
          <h2>{t.installTitle}</h2>
          <span className="g-section-en">{t.installSubtitle}</span>
        </div>
        <div className="g-grid-2">
          <CommandBlock command="npm install github:y8nju/linekit" />
          <Code title="main.tsx">{`import 'linekit/styles.css';
import { Button } from 'linekit';`}</Code>
        </div>
        <p className="g-note">{t.installNote}</p>
      </section>

      {/* ---------------------------------------------------- Principles */}
      <section className="g-landing-block">
        <div className="g-section-head">
          <span className="g-section-no">RULES</span>
          <h2>{t.principlesTitle}</h2>
          <span className="g-section-en">{t.principlesSubtitle}</span>
        </div>
        <div className="g-grid-2">
          {t.principles.map(([title, desc], i) => (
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
        </div>
        <p className="g-note">{t.principlesNote}</p>
      </section>

      {/* ---------------------------------------------------- Components */}
      <section className="g-landing-block">
        <div className="g-section-head">
          <span className="g-section-no">18</span>
          <h2>{t.previewTitle}</h2>
          <span className="g-section-en">{t.previewSubtitle}</span>
        </div>
        <p className="g-lead">{t.previewLead}</p>

        <div className="g-tile-grid">
          <Tile name="Button" path="/components/button" no="06">
            <div className="g-row">
              <Button>primary</Button>
              <Button variant="dashed">dashed</Button>
              <Button variant="ghost">ghost</Button>
            </div>
          </Tile>

          <Tile name="Card" path="/components/card" no="07">
            <Card variant="double">
              <CardHeader>
                <div>
                  <CardEyebrow>A-101</CardEyebrow>
                  <CardTitle>{t.tileCardTitle}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{t.tileCardDesc}</CardDescription>
              </CardContent>
            </Card>
          </Tile>

          <Tile name="Badge" path="/components/badge" no="08">
            <div className="g-row">
              <Badge>default</Badge>
              <Badge variant="dashed">dashed</Badge>
              <Badge variant="double" marker numeric>
                REV-04
              </Badge>
            </div>
          </Tile>

          <Tile name="Input" path="/components/input" no="09">
            <Input label={t.tileInputLabel} placeholder={t.tileInputPlaceholder} />
          </Tile>

          <Tile name="Select" path="/components/select" no="10">
            <Select
              label={t.tileSelectLabel}
              placeholder={t.tileSelectPlaceholder}
              options={[
                { value: 'a101', label: t.tileSelectPlan },
                { value: 'a201', label: t.tileSelectElevation },
              ]}
            />
          </Tile>

          <Tile name="Textarea" path="/components/textarea" no="11">
            <Textarea label={t.tileTextareaLabel} rows={2} placeholder={t.tileTextareaPlaceholder} />
          </Tile>

          <Tile name="Checkbox" path="/components/checkbox" no="12">
            <div className="g-stack">
              <Checkbox
                label={t.tileCheckboxDone}
                checked={checked}
                onCheckedChange={setChecked}
              />
              <Checkbox label={t.tileCheckboxPartial} indeterminate defaultChecked />
            </div>
          </Tile>

          <Tile name="Switch" path="/components/switch" no="13">
            <Switch
              label={t.tileSwitchLabel}
              checked={gridOn}
              onCheckedChange={setGridOn}
            />
          </Tile>

          <Tile name="RadioGroup" path="/components/radio-group" no="14">
            <RadioGroup label={t.tileRadioLabel} defaultValue="plan">
              <Radio value="plan" label={t.tileRadioPlan} />
              <Radio value="section" label={t.tileRadioSection} />
            </RadioGroup>
          </Tile>

          <Tile name="Tabs" path="/components/tabs" no="15">
            <Tabs defaultValue="list">
              <TabsList>
                <TabsTrigger value="list">{t.tileTabList}</TabsTrigger>
                <TabsTrigger value="detail">{t.tileTabDetail}</TabsTrigger>
              </TabsList>
              <TabsContent value="list">
                <p className="g-tile-text">{t.tileTabListPanel}</p>
              </TabsContent>
              <TabsContent value="detail">
                <p className="g-tile-text">{t.tileTabDetailPanel}</p>
              </TabsContent>
            </Tabs>
          </Tile>

          <Tile name="Table" path="/components/table" no="16">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t.tileTableItem}</TableHead>
                  <TableHead align="right">{t.tileTableDimension}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{t.tileTableFrame}</TableCell>
                  <TableCell align="right" numeric>
                    1,200.0
                  </TableCell>
                </TableRow>
                <TableRow dashed>
                  <TableCell>{t.tileTablePartition}</TableCell>
                  <TableCell align="right" numeric>
                    840.5
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Tile>

          <Tile name="Modal" path="/components/modal" no="17">
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              {t.tileModalOpen}
            </Button>
            <Modal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              eyebrow="MODAL"
              title={t.tileModalTitle}
              description={t.tileModalDesc}
              closeLabel={t.tileModalCloseLabel}
              footer={
                <>
                  <Button variant="ghost" onClick={() => setModalOpen(false)}>
                    {t.tileModalCancel}
                  </Button>
                  <Button onClick={() => setModalOpen(false)}>{t.tileModalApprove}</Button>
                </>
              }
            >
              <p className="g-tile-text">{t.tileModalBody}</p>
            </Modal>
          </Tile>

          <Tile name="Toast" path="/components/toast" no="18">
            <div className="g-stack">
              <Toast title={t.tileToastTitle} message={t.tileToastMessage} closeLabel={t.tileToastCloseLabel} />
              <Button
                variant="dashed"
                onClick={() =>
                  toast({ title: t.tileToastNotifyTitle, message: t.tileToastNotifyMessage, closeLabel: t.tileToastCloseLabel })
                }
              >
                {t.tileToastButton}
              </Button>
            </div>
          </Tile>

          <Tile name="Alert" path="/components/alert" no="19">
            <Alert
              variant="double"
              title={t.tileAlertTitle}
              description={t.tileAlertDesc}
            />
          </Tile>

          <Tile name="Tooltip" path="/components/tooltip" no="20">
            <div className="g-tile-tooltip">
              <Tooltip content={t.tileTooltipContent} delay={0}>
                <Button variant="secondary">{t.tileTooltipButton}</Button>
              </Tooltip>
            </div>
          </Tile>

          <Tile name="Pagination" path="/components/pagination" no="21">
            <Pagination
              page={page}
              totalPages={12}
              onPageChange={setPage}
              prevLabel={t.tilePaginationPrevLabel}
              nextLabel={t.tilePaginationNextLabel}
              ariaLabel={t.tilePaginationAriaLabel}
              pageLabel={t.tilePaginationPageLabel}
            />
          </Tile>

          <Tile name="Divider" path="/components/divider" no="22">
            <div className="g-stack">
              <Divider variant="default" spacing="none" label={t.tileDividerLabel} />
              <Divider variant="dashed" spacing="none" />
              <Divider variant="double" spacing="none" />
            </div>
          </Tile>

          <Tile name="Skeleton" path="/components/skeleton" no="23">
            <div className="g-stack">
              <Skeleton variant="default" height={40} />
              <Skeleton variant="text" lines={2} />
            </div>
          </Tile>
          <Tile name="Accordion" path="/components/accordion" no="24">
            <Accordion defaultValue="a">
              <AccordionItem value="a" title={t.tileAccordionTitle}>
                {t.tileAccordionBody}
              </AccordionItem>
            </Accordion>
          </Tile>

          <Tile name="Breadcrumb" path="/components/breadcrumb" no="25">
            <Breadcrumb
              ariaLabel={t.tileBreadcrumbAriaLabel}
              items={[
                { label: t.tileBreadcrumbHome, href: '#/' },
                { label: t.tileBreadcrumbCurrent },
              ]}
            />
          </Tile>

          <Tile name="Progress" path="/components/progress" no="26">
            <Progress value={65} label={t.tileProgressLabel} showValue />
          </Tile>

          <Tile name="Spinner" path="/components/spinner" no="27">
            <Spinner label={t.tileSpinnerLabel} showLabel />
          </Tile>

          <Tile name="Drawer" path="/components/drawer" no="28">
            <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
              {t.tileDrawerOpen}
            </Button>
            <Drawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              title={t.tileDrawerTitle}
              closeLabel={t.tileDrawerCloseLabel}
            >
              {t.tileDrawerBody}
            </Drawer>
          </Tile>

          <Tile name="DropdownMenu" path="/components/dropdown-menu" no="29">
            <DropdownMenu
              items={[
                { label: t.tileDropdownEdit, onSelect: () => {} },
                { label: t.tileDropdownDuplicate, onSelect: () => {} },
                { label: t.tileDropdownDelete, onSelect: () => {} },
              ]}
            >
              <Button variant="secondary">{t.tileDropdownButton}</Button>
            </DropdownMenu>
          </Tile>

          <Tile name="Popover" path="/components/popover" no="30">
            <Popover title={t.tilePopoverTitle} content={t.tilePopoverBody}>
              <Button variant="secondary">{t.tilePopoverButton}</Button>
            </Popover>
          </Tile>

          <Tile name="Slider" path="/components/slider" no="31">
            <Slider
              label={t.tileSliderLabel}
              value={sliderValue}
              onValueChange={setSliderValue}
              showValue
            />
          </Tile>

          <Tile name="Avatar" path="/components/avatar" no="32">
            <AvatarGroup max={3} overflowLabel={t.tileAvatarOverflowLabel}>
              <Avatar name={t.tileAvatarName} status="online" statusLabel={t.tileAvatarStatusLabel} />
              <Avatar name="Kim Minjun" />
              <Avatar name="Lee Sara" variant="dashed" />
              <Avatar name="Park Jun" />
            </AvatarGroup>
          </Tile>

          <Tile name="Empty" path="/components/empty" no="33">
            <Empty size="sm" title={t.tileEmptyTitle} />
          </Tile>

          <Tile name="InputNumber" path="/components/input-number" no="34">
            <InputNumber label={t.tileInputNumberLabel} defaultValue={3} min={0} max={99} decrementLabel={t.tileInputNumberDecrementLabel} incrementLabel={t.tileInputNumberIncrementLabel} />
          </Tile>

          <Tile name="Kbd" path="/components/kbd" no="35">
            <Kbd keys={['Ctrl', 'K']} />
          </Tile>

          <Tile name="Rate" path="/components/rate" no="36">
            <Rate label={t.tileRateLabel} defaultValue={3.5} allowHalf />
          </Tile>

          <Tile name="Segmented" path="/components/segmented" no="37">
            <Segmented
              ariaLabel={t.tileSegmentedLabel}
              options={[
                { label: t.tileSegmentedPlan, value: 'plan' },
                { label: t.tileSegmentedSection, value: 'section' },
              ]}
            />
          </Tile>

          <Tile name="Statistic" path="/components/statistic" no="38">
            <Statistic label={t.tileStatisticLabel} value={1284} delta={12.4} deltaSuffix="%" deltaAriaLabel={t.tileStatisticDeltaAriaLabel} />
          </Tile>

          <Tile name="Steps" path="/components/steps" no="39">
            <Steps
              ariaLabel={t.tileStepsAriaLabel}
              current={1}
              items={t.tileSteps.map((title) => ({ title }))}
            />
          </Tile>

          <Tile name="Tag" path="/components/tag" no="40">
            <Tag checkable defaultChecked>{t.tileTagLabel}</Tag>
          </Tile>

          <Tile name="Timeline" path="/components/timeline" no="41">
            <Timeline
              ariaLabel={t.tileTimelineAriaLabel}
              items={[
                { title: t.tileTimeline[0], status: 'finish' },
                { title: t.tileTimeline[1], status: 'process' },
              ]}
            />
          </Tile>

        </div>
      </section>

      {/* --------------------------------------------------------- CTA */}
      <section className="g-landing-cta-block">
        <h2>{t.ctaTitle}</h2>
        <p>{t.ctaLead}</p>
        <div className="g-landing-cta">
          <Link to="/getting-started" className="g-landing-cta-link">
            <Button size="lg">{t.ctaStart}</Button>
          </Link>
          <Link to="/tokens" className="g-landing-cta-link">
            <Button size="lg" variant="secondary">
              {t.ctaTokens}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
