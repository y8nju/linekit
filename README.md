# linekit

화이트 배경(`#FFFFFF`) 위에 레드 직선·점선·이중선·각진 박스 라인만으로 구성하는 **엄격한 두 컬러(White + Red) 디자인 시스템 및 무의존성 React 컴포넌트 라이브러리**입니다.

- **엄격한 두 컬러 원칙**: 화이트 배경 + 레드 계열(`--line`, `--text` 및 투명도 단계)만 사용합니다.
- **선과 각진 박스 전용**: 카드 채움, 채움 블록, 라운드 모서리(`border-radius: 0px`), 사진, 검정/회색 텍스트를 일절 사용하지 않습니다.
- **런타임 의존성 0개**: `react >= 18`만 `peerDependencies`로 요구합니다.
- **순수 CSS 변수 토큰 + 컴포넌트 CSS**: Tailwind 없이 바로 사용할 수 있습니다.
- **순수 `tsc` 빌드**: 별도 번들러 없이 ESM + `.d.ts` 타입 선언을 출력합니다.

---

## 설치

```bash
npm install linekit
```

> `react >= 18`이 프로젝트에 설치되어 있어야 합니다.

### 스타일 불러오기

앱 진입점(`main.tsx`, `app/layout.tsx` 등)에서 전체 스타일시트를 한 번 import 합니다.

```tsx
import 'linekit/styles.css';
```

토큰과 컴포넌트 스타일을 분리해 불러올 수도 있습니다.

```tsx
import 'linekit/tokens.css';      // CSS 변수 토큰 + .lk-box / .lk-rule 유틸리티
import 'linekit/components.css';  // 컴포넌트 스타일 (.lk-*)
```

---

## 디자인 토큰

모든 컴포넌트는 두 컬러 원칙 안에서 정의된 CSS 변수만 참조합니다. 필요하면 `:root` 또는 특정 컨테이너에서 `--red-rgb`만 재정의해 레드 계열 톤을 미세 조정할 수 있습니다.

| 토큰 | 기본값 | 용도 |
| --- | --- | --- |
| `--bg` | `#ffffff` | 전역 화이트 배경 (모든 박스·카드·입력·모달 공통) |
| `--red-rgb` | `214, 31, 38` | 기준 레드 RGB 채널 (`#d61f26`) |
| `--line` | `rgb(var(--red-rgb))` | 기본 직선·점선·박스 외곽선 |
| `--line-strong` | `rgb(var(--red-rgb))` | 강조 경계선 |
| `--line-soft` | `rgba(var(--red-rgb), 0.34)` | 보조 구분선·비활성 경계선 |
| `--line-faint` | `rgba(var(--red-rgb), 0.18)` | 얇은 그리드 보조선 |
| `--text` | `rgb(var(--red-rgb))` | 기본 본문·제목 텍스트 |
| `--text-secondary` | `rgba(var(--red-rgb), 0.78)` | 보조 설명·레이블 |
| `--text-muted` | `rgba(var(--red-rgb), 0.56)` | 메타 정보·비활성 탭 |
| `--text-faint` | `rgba(var(--red-rgb), 0.36)` | 플레이스홀더·비활성 텍스트 |
| `--radius` | `0px` | 전 컴포넌트 0px 직각 모서리 |
| `--line-w` / `--line-w-md` / `--line-w-strong` | `1px` / `1.5px` / `2px` | 선 굵기 단계 |
| `--overlay` | `rgba(255, 255, 255, 0.88)` | 모달 화이트 반투명 베일 |

TypeScript에서도 기본 토큰 상수와 CSS 변수 이름을 참조할 수 있습니다.

```ts
import { LINEKIT_TOKENS, LINEKIT_CSS_VARS } from 'linekit/tokens';
```

---

## 컴포넌트 목록 (13종)

| 컴포넌트 | 주요 변형 / 표현 방식 |
| --- | --- |
| `Button` | `primary`(2px 직선), `secondary`(1px 직선), `dashed`(점선), `double`(이중선), `ghost`(무테→호버 점선), 사각 라인 스피너 |
| `Card` | `Card`, `CardHeader`, `CardEyebrow`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` (`default` / `strong` / `dashed` / `double` / `soft`) |
| `Input` | `box`(사각 박스), `underline`(하단 직선), `dashed`(점선 박스), `label` / `helperText` / `error` / `leftSlot` / `rightSlot` / `numeric` |
| `Select` | `box` / `underline` / `dashed`, `options` 및 `SelectOptionGroup`, 레드 선형 화살표 |
| `Badge` | `solid` / `strong` / `dashed` / `soft` / `double`, `marker`(빈 사각 프레임), `strikethrough`, `numeric` |
| `Modal` | 화이트 반투명 베일 + 2중 외곽선 직각 박스, 포커스 트랩 / `Esc` 닫기 / 포커스 복원 (`useDialogA11y`) |
| `Toast` | `Toast`, `ToastProvider`, `useToast`, 톤(`default` / `strong` / `dashed` / `soft` / `double`) |
| `Tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `boxed` / `underline` / `dashed`, 방향키 내비게이션 |
| `Table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `TableEmpty`, `framed` / `grid` |
| `Checkbox` | 빈 사각 박스 + 레드 체크/부분선택 스트로크 (`indeterminate` 지원) |
| `Switch` | 점선/직선 사각 트랙 + 이동형 빈 사각 썸 & ON 세로 직선 표시 |
| `Divider` | `horizontal` / `vertical`, `solid` / `dashed` / `dotted` / `double` / `soft`, 인라인 `label` 지원 |
| `Skeleton` | `box` / `text` / `rule`, 점선 외곽 프레임 펄스 애니메이션 (`lines` 스택 지원) |

---

## 사용 예시

```tsx
import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Divider,
  Input,
  Modal,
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
  ToastProvider,
  useToast,
} from 'linekit';
import 'linekit/styles.css';

function SpecSheet() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(true);
  const [gridOn, setGridOn] = useState(true);
  const { toast } = useToast();

  return (
    <Card variant="strong">
      <CardHeader>
        <div>
          <CardEyebrow>SHEET 01 · LINE SYSTEM</CardEyebrow>
          <CardTitle>도면 사양서</CardTitle>
        </div>
        <Badge variant="double" marker numeric>
          REV-04
        </Badge>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="table" variant="boxed">
          <TabsList>
            <TabsTrigger value="table">목록</TabsTrigger>
            <TabsTrigger value="skeleton">로딩</TabsTrigger>
          </TabsList>

          <TabsContent value="table">
            <Table grid={gridOn}>
              <TableHeader>
                <TableRow>
                  <TableHead align="center">확인</TableHead>
                  <TableHead>항목</TableHead>
                  <TableHead align="right">치수 (MM)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow muted={!checked}>
                  <TableCell align="center">
                    <Checkbox
                      checked={checked}
                      onChange={(e) => setChecked(e.target.checked)}
                      aria-label="검수 완료"
                    />
                  </TableCell>
                  <TableCell>외곽 프레임</TableCell>
                  <TableCell align="right" numeric>
                    1,200.0
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="skeleton">
            <Skeleton lines={3} />
          </TabsContent>
        </Tabs>

        <Divider variant="dashed" label="OPTIONS" spacing="md" />

        <Switch
          checked={gridOn}
          onCheckedChange={setGridOn}
          label="세로 그리드 선 표시"
        />
      </CardContent>

      <CardFooter>
        <Button
          variant="dashed"
          onClick={() =>
            toast({ title: 'NOTICE', message: '사양을 저장했습니다.', tone: 'double' })
          }
        >
          알림 테스트
        </Button>
        <Button variant="primary" onClick={() => setOpen(true)}>
          항목 추가
        </Button>
      </CardFooter>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        eyebrow="ENTRY"
        title="새 도면 항목"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              확인
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 12 }}>
          <Input label="항목명" placeholder="예: 기준 축선" />
          <Select
            label="선 스타일"
            options={[
              { value: 'solid', label: '실선 (Solid)' },
              { value: 'dashed', label: '점선 (Dashed)' },
              { value: 'double', label: '이중선 (Double)' },
            ]}
          />
        </div>
      </Modal>
    </Card>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <SpecSheet />
    </ToastProvider>
  );
}
```

---

## 디렉터리 구조

```text
src/
├── index.ts                 # 전체 패키지 진입점
├── tokens.ts                # CSS 변수 이름 및 기본값 상수
├── styles/
│   ├── tokens.css           # 두 컬러 CSS 변수 토큰 + 유틸리티
│   ├── components.css       # 컴포넌트 스타일 (.lk-*)
│   └── index.css            # tokens.css + components.css 통합 진입점
├── utils/
│   ├── cn.ts                # className 병합 유틸
│   └── useDialogA11y.ts     # 모달 포커스 트랩 / Esc / 포커스 복원 훅
└── components/
    ├── Badge.tsx
    ├── Button.tsx
    ├── Card.tsx
    ├── Checkbox.tsx
    ├── Divider.tsx
    ├── Input.tsx
    ├── Modal.tsx
    ├── Select.tsx
    ├── Skeleton.tsx
    ├── Switch.tsx
    ├── Table.tsx
    ├── Tabs.tsx
    ├── Toast.tsx
    └── index.ts
```

---

## 빌드 및 타입 검증

```bash
npm install
npm run typecheck
npm run build
```
