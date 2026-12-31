import {
  Badge,
  Button,
} from 'linekit';
import { Code, Demo, Section } from '../components/Section';

export function GettingStarted() {
  return (
    <Section
      id="getting-started"
      no="02"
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
