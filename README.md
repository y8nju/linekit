# linekit

화이트 배경(`#FFFFFF`) 위에 레드 직선·점선·이중선·각진 박스 라인만으로 구성하는 **엄격한 두 컬러(White + Red) 디자인 시스템 및 무의존성 React 컴포넌트 라이브러리**입니다.

- **엄격한 두 컬러 원칙**: 화이트 배경 + 레드 계열(`--lk-line`, `--lk-text` 및 투명도 단계)만 사용합니다. 다크 테마에서는 캔버스가 니어블랙으로 반전되고 레드가 밝아집니다.
- **선과 각진 박스 전용**: 카드 채움, 채움 블록, 라운드 모서리(`border-radius: 0px`), 사진, 검정/회색 텍스트를 일절 사용하지 않습니다.
- **런타임 의존성 0개**: `react >= 18`, `react-dom >= 18`(Modal 포털)만 `peerDependencies`로 요구합니다.
- **순수 CSS 변수 토큰 + 컴포넌트 CSS**: Tailwind 없이 바로 사용할 수 있습니다.
- **순수 `tsc` 빌드**: 별도 번들러 없이 ESM + `.d.ts` 타입 선언을 출력합니다.

가이드와 컴포넌트만으로 조립한 화면 예시(대시보드·로그인·설정·상품 목록·게시판·주문·결제·테마 플레이그라운드)는 [linekit 가이드](https://y8nju.github.io/linekit/)의 예시 메뉴에서 확인할 수 있습니다. 세트로 쓰는 squarekit 아이콘 69종도 가이드의 [아이콘 메뉴](https://y8nju.github.io/linekit/icons)에서 검색·복사할 수 있습니다.

---

## 설치

```bash
npm install github:y8nju/linekit
```

> `react >= 18`과 `react-dom >= 18`이 프로젝트에 설치되어 있어야 합니다.

### 스타일 불러오기

앱 진입점(`main.tsx`, `app/layout.tsx` 등)에서 전체 스타일시트를 한 번 import 합니다.

```tsx
import 'linekit/styles.css';
```

토큰과 컴포넌트 스타일을 분리해 불러올 수도 있습니다. 전역 문서 기본값(body·제목·링크·스크롤바·모션 감소)은 `base.css`로 분리되어 있어 선택적으로 적용합니다(`styles.css`에는 포함).

```tsx
import 'linekit/tokens.css';      // CSS 변수 토큰 + .lk-box / .lk-rule 유틸리티
import 'linekit/base.css';        // (선택) 전역 문서 기본값
import 'linekit/components.css';  // 컴포넌트 스타일 (.lk-*)
```

---

## 디자인 토큰

모든 컴포넌트는 두 컬러 원칙 안에서 정의된 `--lk-*` CSS 변수만 참조합니다. 잉크 컬러의 정식 진입점은 `--lk-accent-rgb`입니다. 상위에서 지정하면 레드가 아닌 그 컬러로 전체가 적용되고, 지정하지 않으면 테마 기본 레드로 떨어집니다(해결 순서는 `--lk-accent-rgb` → 구 방식 `--lk-red-rgb` 재정의 → 기본 레드). 파생 토큰(`--lk-line`, `--lk-text` 등)은 `:root`와 `.lk-theme` 양쪽에 선언되어 있어 컨테이너 단위 재정의가 실제로 반영됩니다.

### 사용자 지정 컬러

React에서는 `LkTheme`으로 감싸면 hex를 그대로 지정할 수 있습니다. 앱 최상위를 감싸면 전역 적용, 섹션만 감싸면 부분 적용입니다.

```tsx
import { LkTheme } from 'linekit';

<LkTheme accent="#1d4ed8">
  <App />
</LkTheme>

// 섹션만 + 다크 캔버스 조합
<LkTheme accent="#1d4ed8" theme="dark">
  ...
</LkTheme>
```

CSS만으로는 RGB 채널로 지정합니다(hex → 채널 변환은 `hexToRgbChannels('#1d4ed8') === '29, 78, 216'`, 스타일 객체는 `accentStyle('#1d4ed8')` 헬퍼 사용).

```css
/* 전역 적용 */
:root { --lk-accent-rgb: 29, 78, 216; }

/* 다크에서만 밝힌 변형으로 교체 */
[data-theme="dark"] { --lk-accent-rgb: 96, 165, 250; }
```

```tsx
{/* 컨테이너 부분 적용 (LkTheme 없이 직접) */}
<section className="lk-theme" style={{ '--lk-accent-rgb': '29, 78, 216' } as React.CSSProperties}>
  {/* 이 안쪽만 블루 */}
</section>
```

> **대비 주의**: 본문 텍스트는 캔버스 대비 WCAG AA 4.5:1 이상이어야 합니다. 라이트(화이트)에서 통과하는 컬러도 다크(니어블랙)에서는 어두워 보일 수 있으니, 다크용 밝은 변형을 따로 지정하세요. 가이드 Tokens 페이지에서 컬러를 고르면 양 캔버스 대비를 바로 확인할 수 있습니다.

| 토큰 | 라이트 | 다크 | 용도 |
| --- | --- | --- | --- |
| `--lk-bg` | `#ffffff` | `#0a0a0a` | 전역 배경 (모든 박스·카드·입력·모달 공통) |
| `--lk-accent-rgb` | — (미설정) | — (미설정) | 사용자 지정 액센트 RGB 채널. 설정 시 전체 잉크 컬러 교체 |
| `--lk-ink-rgb` | `var(--lk-accent-rgb, var(--lk-red-rgb))` | `var(--lk-accent-rgb, var(--lk-red-rgb))` | 해결된 잉크 채널 (액센트 우선, 없으면 레드) |
| `--lk-red-rgb` | `214, 31, 38` | `255, 77, 84` | 기본 레드 RGB 채널 (`#d61f26` / 다크 `#ff4d54`), 구 재정의 방식 호환 |
| `--lk-line` | `rgb(var(--lk-ink-rgb))` | `rgb(var(--lk-ink-rgb))` | 기본 직선·점선·박스 외곽선 |
| `--lk-line-strong` | `rgb(var(--lk-ink-rgb))` | `rgb(var(--lk-ink-rgb))` | 강조 경계선 |
| `--lk-line-medium` | `rgba(var(--lk-ink-rgb), 0.65)` | `rgba(var(--lk-ink-rgb), 0.65)` | 비텍스트 경계선 (양 테마 대비 3:1 이상, 예: 꺼진 Switch) |
| `--lk-line-soft` | `rgba(var(--lk-ink-rgb), 0.34)` | `rgba(var(--lk-ink-rgb), 0.34)` | 보조 구분선·비활성 경계선 |
| `--lk-line-faint` | `rgba(var(--lk-ink-rgb), 0.18)` | `rgba(var(--lk-ink-rgb), 0.18)` | 얇은 그리드 보조선 |
| `--lk-text` | `rgb(var(--lk-ink-rgb))` | `rgb(var(--lk-ink-rgb))` | 기본 본문·제목 텍스트 |
| `--lk-text-secondary` | `rgba(var(--lk-ink-rgb), 0.94)` | `rgba(var(--lk-ink-rgb), 0.94)` | 보조 설명·레이블 (WCAG AA 4.5:1 이상) |
| `--lk-text-muted` | `rgba(var(--lk-ink-rgb), 0.9)` | `rgba(var(--lk-ink-rgb), 0.9)` | 메타 정보·비활성 탭 (WCAG AA 4.5:1 이상) |
| `--lk-text-faint` | `rgba(var(--lk-ink-rgb), 0.7)` | `rgba(var(--lk-ink-rgb), 0.7)` | 플레이스홀더·비활성 텍스트 전용 |
| `--lk-radius` | `0px` | `0px` | 전 컴포넌트 0px 직각 모서리 |
| `--lk-line-w` / `--lk-line-w-md` / `--lk-line-w-strong` | `1px` / `1.5px` / `2px` | `1px` / `1.5px` / `2px` | 선 굵기 단계 |
| `--lk-overlay` | `rgba(255, 255, 255, 0.88)` | `rgba(10, 10, 10, 0.88)` | 모달 반투명 베일 (라이트 화이트 / 다크 니어블랙) |

TypeScript에서도 기본 토큰 상수와 CSS 변수 이름을 참조할 수 있습니다.

```ts
import { LINEKIT_TOKENS, LINEKIT_DARK_TOKENS, LINEKIT_CSS_VARS } from 'linekit/tokens';
```

### 다크 모드

`data-theme="dark"`를 `<html>`에 붙이면 전역 다크 테마가 됩니다. 캔버스는 니어블랙(`#0a0a0a`)으로 반전되고, 레드는 `#ff4d54`로 밝아져 같은 투명도 단계에서 WCAG AA 대비(본문 약 6.1:1, 보조 약 5.5:1, muted 약 5.1:1)를 유지합니다. 시스템 설정을 따르려면 초기 렌더 전에 스크립트로 속성을 정하세요.

```html
<script>
  document.documentElement.dataset.theme =
    localStorage.getItem('theme') ??
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
</script>
```

특정 영역만 다크(또는 다크 페이지 안의 라이트)로 만들려면 `.lk-theme` 컨테이너에 속성을 붙입니다. 컨테이너가 자기 캔버스 배경과 텍스트 색을 칠합니다. 전역 액센트(`--lk-accent-rgb`)를 지정했다면 다크에서도 그 컬러가 유지되므로, 대비가 부족하면 `[data-theme="dark"]`에 밝힌 변형을 따로 지정하세요(위 사용자 지정 컬러 참고).

```tsx
<section className="lk-theme" data-theme="dark">
  {/* 이 안쪽만 다크 */}
</section>
```

---

## 컴포넌트 목록 (36종)

| 컴포넌트 | 주요 변형 / 표현 방식 |
| --- | --- |
| `Button` | `primary`(2px 직선), `secondary`(1px 직선), `dashed`(점선), `double`(이중선), `ghost`(무테→호버 점선), 사각 라인 스피너 |
| `Card` | `Card`, `CardHeader`, `CardEyebrow`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` (`default` / `strong` / `dashed` / `double` / `soft`) |
| `Input` | `default`(사각 박스), `underline`(하단 직선), `dashed`(점선 박스), `label` / `helperText` / `error` / `leftSlot` / `rightSlot` / `numeric` |
| `Textarea` | `default` / `underline` / `dashed`, `label` / `helperText` / `error`, `rows`, `autoResize` + `maxRows` |
| `Select` | `default` / `underline` / `dashed`, `options` 및 `SelectOptionGroup`, 레드 선형 화살표 |
| `Badge` | `default` / `strong` / `dashed` / `soft` / `double`, `marker`(빈 사각 프레임), `strikethrough`, `numeric` |
| `Modal` | 반투명 베일 + 2중 외곽선 직각 박스, 포커스 트랩 / `Esc` 닫기 / 포커스 복원 (`useDialogA11y`) |
| `Toast` | `Toast`, `ToastProvider`, `useToast`, `variant`(`default` / `strong` / `dashed` / `soft` / `double`), 호버·포커스 시 자동 닫힘 타이머 정지, `ToastProvider`/`toast()`의 `closeLabel`로 닫기 버튼 라벨 현지화 |
| `Tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `default` / `underline` / `dashed`, 방향키 내비게이션 |
| `Table` | `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`, `TableEmpty`, `framed` / `grid` |
| `Checkbox` | 빈 사각 박스 + 레드 체크/부분선택 스트로크 (`indeterminate` 지원), `onCheckedChange(checked)`와 네이티브 `onChange` 모두 지원 |
| `RadioGroup` | `RadioGroup` + `Radio`, 네이티브 radio 기반, `value` / `onValueChange`, `orientation`, 방향키 이동 + roving tabindex |
| `Switch` | 점선/직선 사각 트랙 + 이동형 빈 사각 썸 & ON 세로 직선 표시, `onCheckedChange(checked)` |
| `Alert` | `default` / `strong` / `dashed` / `soft` / `double`, `title` / `description` / `icon`, `dismissible`, `role`(`alert` / `status` / `note`) |
| `Tooltip` | `placement`(`top` / `bottom` / `left` / `right`), `delay`, 호버·포커스 표시, `Esc` 닫기, `aria-describedby` 연결 |
| `Pagination` | `page` / `totalPages` / `onPageChange`, `siblingCount` / `boundaryCount`, 현재 페이지는 이중선 + `aria-current`, `prevLabel`/`nextLabel`/`ariaLabel`/`pageLabel`(함수 또는 `{page}` 템플릿)로 라벨 현지화 |
| `Divider` | `horizontal` / `vertical`, `default` / `dashed` / `dotted` / `double` / `soft`, 인라인 `label` 지원 |
| `Skeleton` | `default` / `text` / `rule`, 점선 외곽 프레임 펄스 애니메이션 (`lines` 스택 지원) |
| `Accordion` | `Accordion` + `AccordionItem`, `type`(`single` / `multiple`), `collapsible`, 방향키 헤더 이동, `default` / `dashed` / `double` |
| `Breadcrumb` | `items`(label/href/onClick/current), `separator`, 마지막 항목 `aria-current="page"` |
| `Progress` | `value` / `max`, `indeterminate`, 해칭 패턴 진행 표시, `label` / `showValue`, `default` / `dashed` / `double` |
| `Spinner` | 사각 라인 회전, `size`(`sm` / `md` / `lg` / 숫자 px), `label`(`role="status"`), `default` / `dashed` / `double` |
| `Drawer` | `side`(`left` / `right` / `top` / `bottom`), 포털 + 포커스 트랩 / `Esc` / 오버레이 닫기 (Modal 계약) |
| `DropdownMenu` | `items`(label/onSelect/disabled/shortcut/separator), 포털 포지셔닝 + 뷰포트 flip/clamp, 방향키·typeahead·`Esc` |
| `Popover` | `placement` / `align`, 포털 포지셔닝 + flip/clamp, `Esc`·바깥 클릭 닫기, 트리거 포커스 복귀 |
| `Slider` | 네이티브 range 기반, `value` / `onValueChange`, `label` / `helperText` / `error`, `showValue`, 해칭 트랙 |
| `Avatar` | `Avatar` + `AvatarGroup`, 사진 없이 이니셜/아이콘, 각진 사각, `status`(선 종류로 구분), `max` + `+N` 오버플로 |
| `Empty` | 빈 상태, 점선 사각 프레임 아이콘, `title` / `description` / `action`, `default` / `dashed` |
| `InputNumber` | `value` / `onValueChange(number|null)`, `min` / `max` / `step` / `precision`, 스테퍼 버튼, `role="spinbutton"`, 방향키·PageUp/Down·Home/End |
| `Kbd` | 키캡 표시, `keys` 조합키 나열, `default` / `dashed` / `soft` |
| `Rate` | 별 대신 각진 사각 마크(해칭), `allowHalf` / `allowClear`, `role="slider"`, 방향키·Home/End |
| `Segmented` | `options`, `joined`(공유 테두리) / `inset`(트랙+칩), `block`, 방향키 이동 + roving tabindex |
| `Statistic` | 천단위 포맷, `prefix` / `suffix`, `delta` 증감(선 화살표 + 밑줄 종류), `default` / `boxed` / `dashed` / `double` |
| `Steps` | `items` / `current`, 상태 자동 판정(체크/이중 밑줄/점선), 가로·세로, `onChange` 시 버튼 시맨틱, `aria-current="step"` |
| `Tag` | `closable` / `onClose`, `checkable`(`aria-pressed`), `icon`, `default` / `strong` / `dashed` / `soft` / `double` |
| `Timeline` | 사각 마커(완료 이중선/현재 굵은 선/대기 점선), `mode`(`left` / `alternate`), `reverse`, `boxed` |

모든 컴포넌트의 기본 변형 이름은 `default`로 통일되어 있습니다(Button의 `primary`/`secondary`만 의미 기반 이름 유지).

---

## 아이콘

linekit과 세트로 쓰는 아이콘은 별도 패키지 [squarekit](https://github.com/y8nju/squarekit)(24×24 격자, 각진 선, 69종)입니다. 가이드의 [아이콘 메뉴](https://y8nju.github.io/linekit/icons)에서 검색·카테고리 필터로 찾고, 클릭하면 JSX가 복사됩니다.

```bash
npm install github:y8nju/squarekit
```

```tsx
import { SearchIcon } from 'squarekit';

<SearchIcon size={24} />
```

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
        <Tabs defaultValue="table" variant="default">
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
            toast({ title: 'NOTICE', message: '사양을 저장했습니다.', variant: 'double' })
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
│   ├── base.css             # (선택) 전역 문서 기본값
│   ├── components.css       # 컴포넌트 스타일 (.lk-*)
│   └── index.css            # tokens.css + base.css + components.css 통합 진입점
├── utils/
│   ├── cn.ts                # className 병합 유틸
│   ├── accent.ts            # 액센트 컬러 파싱/변환 헬퍼 (hexToRgbChannels 등)
│   ├── useDialogA11y.ts     # 모달 포커스 트랩 / Esc / 포커스 복원 훅
│   └── usePortalTheme.ts    # 포털 콘텐츠 부분 테마 전달 훅
└── components/            # 컴포넌트 36종
    ├── Accordion / Alert / Avatar / Badge
    ├── Breadcrumb / Button / Card / Checkbox
    ├── Divider / Drawer / DropdownMenu / Empty
    ├── Input / InputNumber / Kbd / Modal
    ├── Pagination / Popover / Progress / RadioGroup
    ├── Rate / Segmented / Select / Skeleton
    ├── Slider / Spinner / Statistic / Steps
    ├── Switch / Table / Tabs / Tag
    ├── Textarea / Theme(LkTheme) / Timeline / Toast
    ├── Tooltip
    └── index.ts
```

---

## 빌드 및 타입 검증

```bash
npm install
npm run lint
npm test
npm run typecheck
npm run build
npm run build:docs
```
