import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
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
import { Code } from '../components/Section';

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

const LINE_TYPES = [
  { variant: 'default', label: '실선', en: 'SOLID' },
  { variant: 'dashed', label: '점선', en: 'DASHED' },
  { variant: 'dotted', label: '점', en: 'DOTTED' },
  { variant: 'double', label: '이중선', en: 'DOUBLE' },
  { variant: 'soft', label: '연한 선', en: 'SOFT' },
] as const;

const PRINCIPLES: [string, string][] = [
  ['두 컬러만', '화이트와 레드 계열뿐. 검정·회색 텍스트는 없습니다.'],
  ['선과 각진 박스', '채움·사진·그라데이션 없이 직선, 점선, 이중선으로 위계를 만듭니다.'],
  ['모서리는 0px', '모든 컴포넌트의 border-radius는 0으로 고정됩니다.'],
  ['위계는 선의 종류로', '강조는 색이 아니라 선 굵기와 종류로 표현합니다.'],
];

export function Home() {
  const { toast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(3);
  const [checked, setChecked] = useState(true);
  const [gridOn, setGridOn] = useState(true);

  return (
    <div className="g-landing">
      {/* ---------------------------------------------------------- Hero */}
      <section className="g-landing-hero">
        <div className="g-landing-hero-top">
          <p className="g-hero-eyebrow">Two-Color Line Design System</p>
          <span className="g-landing-coord" aria-hidden="true">
            X 0.00 / Y 0.00 — SCALE 1:1
          </span>
        </div>
        <h1>
          흰 종이 위에,
          <br />
          <span className="g-landing-h1-line">붉은 선</span>만으로.
        </h1>
        <p className="g-landing-lead">
          linekit은 화이트 배경 위에 레드 직선·점선·이중선·각진 박스
          라인만으로 구성하는 엄격한 두 컬러 디자인 시스템이자, 런타임
          의존성 0개의 React 컴포넌트 라이브러리입니다. 아래 미리보기는 전부
          실제 컴포넌트로 렌더링됩니다.
        </p>
        <div className="g-landing-cta">
          <Link to="/getting-started" className="g-landing-cta-link">
            <Button size="lg">시작하기 →</Button>
          </Link>
          <Link to="/components/button" className="g-landing-cta-link">
            <Button size="lg" variant="dashed">
              컴포넌트 18종 보기
            </Button>
          </Link>
        </div>
        <div className="g-hero-meta">
          <Badge variant="double" marker numeric>
            v0.1.0
          </Badge>
          <Badge variant="dashed">컴포넌트 18종</Badge>
          <Badge>의존성 0개</Badge>
          <Badge>React ≥ 18</Badge>
          <Badge variant="soft">MIT</Badge>
        </div>

        {/* Line-type showcase */}
        <div className="g-landing-lines" aria-label="선의 종류">
          {LINE_TYPES.map(({ variant, label, en }) => (
            <div key={variant} className="g-landing-line">
              <span className="g-landing-line-label">
                {label} <span>{en}</span>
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
          <h2>설치는 한 줄</h2>
          <span className="g-section-en">Getting Started</span>
        </div>
        <div className="g-grid-2">
          <Code title="Terminal">npm install linekit</Code>
          <Code title="main.tsx">{`import 'linekit/styles.css';
import { Button } from 'linekit';`}</Code>
        </div>
        <p className="g-note">
          순수 CSS 변수 토큰과 컴포넌트 CSS만으로 동작해 Tailwind 없이 바로
          쓸 수 있습니다. 자세한 단계는{' '}
          <Link to="/getting-started">시작하기</Link>에서 확인하세요.
        </p>
      </section>

      {/* ---------------------------------------------------- Principles */}
      <section className="g-landing-block">
        <div className="g-section-head">
          <span className="g-section-no">RULES</span>
          <h2>네 가지 원칙</h2>
          <span className="g-section-en">Principles</span>
        </div>
        <div className="g-grid-2">
          {PRINCIPLES.map(([title, desc], i) => (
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
        <p className="g-note">
          다섯 번째 규칙까지 전체 설명은{' '}
          <Link to="/principles">디자인 원칙</Link>에 있습니다.
        </p>
      </section>

      {/* ---------------------------------------------------- Components */}
      <section className="g-landing-block">
        <div className="g-section-head">
          <span className="g-section-no">18</span>
          <h2>컴포넌트 미리보기</h2>
          <span className="g-section-en">Components</span>
        </div>
        <p className="g-lead">
          타일 제목을 누르면 각 컴포넌트의 데모·props 표 페이지로 이동합니다.
          미리보기 자체도 실제로 조작할 수 있습니다.
        </p>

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
                  <CardTitle>평면도</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>이중선 외곽의 각진 박스 카드입니다.</CardDescription>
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
            <Input label="도면명" placeholder="예: A-101 평면도" />
          </Tile>

          <Tile name="Select" path="/components/select" no="10">
            <Select
              label="도면 선택"
              placeholder="도면을 고르세요"
              options={[
                { value: 'a101', label: 'A-101 평면도' },
                { value: 'a201', label: 'A-201 입면도' },
              ]}
            />
          </Tile>

          <Tile name="Textarea" path="/components/textarea" no="11">
            <Textarea label="검수 메모" rows={2} placeholder="메모를 입력하세요" />
          </Tile>

          <Tile name="Checkbox" path="/components/checkbox" no="12">
            <div className="g-stack">
              <Checkbox
                label="검수 완료"
                checked={checked}
                onCheckedChange={setChecked}
              />
              <Checkbox label="부분 선택" indeterminate defaultChecked />
            </div>
          </Tile>

          <Tile name="Switch" path="/components/switch" no="13">
            <Switch
              label="그리드 선 표시"
              checked={gridOn}
              onCheckedChange={setGridOn}
            />
          </Tile>

          <Tile name="RadioGroup" path="/components/radio-group" no="14">
            <RadioGroup label="도면 종류" defaultValue="plan">
              <Radio value="plan" label="평면도" />
              <Radio value="section" label="단면도" />
            </RadioGroup>
          </Tile>

          <Tile name="Tabs" path="/components/tabs" no="15">
            <Tabs defaultValue="list">
              <TabsList>
                <TabsTrigger value="list">목록</TabsTrigger>
                <TabsTrigger value="detail">상세</TabsTrigger>
              </TabsList>
              <TabsContent value="list">
                <p className="g-tile-text">목록 패널입니다.</p>
              </TabsContent>
              <TabsContent value="detail">
                <p className="g-tile-text">상세 패널입니다.</p>
              </TabsContent>
            </Tabs>
          </Tile>

          <Tile name="Table" path="/components/table" no="16">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>항목</TableHead>
                  <TableHead align="right">치수 (MM)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>외곽 프레임</TableCell>
                  <TableCell align="right" numeric>
                    1,200.0
                  </TableCell>
                </TableRow>
                <TableRow dashed>
                  <TableCell>내부 칸막이</TableCell>
                  <TableCell align="right" numeric>
                    840.5
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Tile>

          <Tile name="Modal" path="/components/modal" no="17">
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              모달 열기
            </Button>
            <Modal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              eyebrow="MODAL"
              title="도면 승인"
              description="승인하면 현재 리비전이 확정됩니다."
              footer={
                <>
                  <Button variant="ghost" onClick={() => setModalOpen(false)}>
                    취소
                  </Button>
                  <Button onClick={() => setModalOpen(false)}>승인</Button>
                </>
              }
            >
              <p className="g-tile-text">포털·포커스 트랩·Esc 닫기를 제공합니다.</p>
            </Modal>
          </Tile>

          <Tile name="Toast" path="/components/toast" no="18">
            <div className="g-stack">
              <Toast title="저장 완료" message="리비전이 확정되었습니다." />
              <Button
                variant="dashed"
                onClick={() =>
                  toast({ title: '알림', message: '토스트 메시지입니다.' })
                }
              >
                토스트 띄우기
              </Button>
            </div>
          </Tile>

          <Tile name="Alert" path="/components/alert" no="19">
            <Alert
              variant="double"
              title="치수 확인 필요"
              description="긴급도는 선의 종류로 표현합니다."
            />
          </Tile>

          <Tile name="Tooltip" path="/components/tooltip" no="20">
            <div className="g-tile-tooltip">
              <Tooltip content="호버와 포커스 모두 표시됩니다" delay={0}>
                <Button variant="secondary">올려보세요</Button>
              </Tooltip>
            </div>
          </Tile>

          <Tile name="Pagination" path="/components/pagination" no="21">
            <Pagination page={page} totalPages={12} onPageChange={setPage} />
          </Tile>

          <Tile name="Divider" path="/components/divider" no="22">
            <div className="g-stack">
              <Divider variant="default" spacing="none" label="SECTION" />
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
        </div>
      </section>

      {/* --------------------------------------------------------- CTA */}
      <section className="g-landing-cta-block">
        <h2>선 하나로 시작하세요.</h2>
        <p>
          설치부터 첫 컴포넌트까지, 시작하기 페이지에서 순서대로 안내합니다.
        </p>
        <div className="g-landing-cta">
          <Link to="/getting-started" className="g-landing-cta-link">
            <Button size="lg">시작하기 →</Button>
          </Link>
          <Link to="/tokens" className="g-landing-cta-link">
            <Button size="lg" variant="secondary">
              디자인 토큰
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
