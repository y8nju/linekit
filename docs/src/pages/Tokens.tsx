import { useState, type CSSProperties } from 'react';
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

export function Tokens() {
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
