import { type ReactNode } from 'react';
import { Badge, Button } from 'linekit';
import { Code, CommandBlock, Demo, Section } from '../components/Section';
import { useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: ReactNode;
  install: string;
  stylesTitle: string;
  stylesLead: ReactNode;
  firstTitle: string;
  save: string;
  saveDraft: string;
  note: ReactNode;
}> = {
  ko: {
    title: '시작하기',
    subtitle: 'Getting Started',
    lead: (
      <>
        linekit은 런타임 의존성이 0개인 React 컴포넌트 라이브러리입니다. 순수 CSS
        변수 토큰과 컴포넌트 CSS만으로 동작하므로 Tailwind 없이 바로 쓸 수
        있습니다. <code>react &gt;= 18</code>과 <code>react-dom &gt;= 18</code>
        (Modal 포털)이 필요합니다.
      </>
    ),
    install: '설치',
    stylesTitle: '스타일 불러오기',
    stylesLead: (
      <>
        앱 진입점에서 전체 스타일시트를 한 번 import 합니다. 전역 문서 기본값
        (body·제목·링크·스크롤바·모션 감소)은 <code>base.css</code>로 분리되어
        있어, 필요 없으면 토큰과 컴포넌트 스타일만 가져갈 수 있습니다.
      </>
    ),
    firstTitle: '첫 컴포넌트',
    save: '저장',
    saveDraft: '임시 저장',
    note: (
      <>
        <strong>패키지 진입점</strong> — <code>linekit</code>(전체),{' '}
        <code>linekit/components</code>(컴포넌트만), <code>linekit/tokens</code>
        (토큰 상수 <code>LINEKIT_TOKENS</code> / <code>LINEKIT_CSS_VARS</code>)를
        제공합니다.
      </>
    ),
  },
  en: {
    title: 'Getting Started',
    subtitle: '시작하기',
    lead: (
      <>
        linekit is a React component library with zero runtime dependencies. It
        runs on pure CSS variable tokens and component CSS, so you can use it
        right away without Tailwind. It requires <code>react &gt;= 18</code> and{' '}
        <code>react-dom &gt;= 18</code> (for the Modal portal).
      </>
    ),
    install: 'Install',
    stylesTitle: 'Import the styles',
    stylesLead: (
      <>
        Import the full stylesheet once at your app entry point. The global
        document defaults (body, headings, links, scrollbar, reduced motion)
        live in a separate <code>base.css</code>, so if you don&apos;t need
        them you can take only the tokens and component styles.
      </>
    ),
    firstTitle: 'Your first component',
    save: 'Save',
    saveDraft: 'Save draft',
    note: (
      <>
        <strong>Package entry points</strong> — <code>linekit</code> (everything),{' '}
        <code>linekit/components</code> (components only), and{' '}
        <code>linekit/tokens</code> (the token constants{' '}
        <code>LINEKIT_TOKENS</code> / <code>LINEKIT_CSS_VARS</code>).
      </>
    ),
  },
};

export function GettingStarted() {
  const t = useStrings(STRINGS);
  return (
    <Section id="getting-started" no="02" title={t.title} en={t.subtitle} lead={t.lead}>
      <h3 className="g-h3">{t.install}</h3>
      <CommandBlock command="npm install github:y8nju/linekit" />

      <h3 className="g-h3">{t.stylesTitle}</h3>
      <p className="g-lead">{t.stylesLead}</p>
      <Code title="main.tsx">{{
        ko: `import 'linekit/styles.css'; // 토큰 + base + 컴포넌트 전체

// 또는 분리해서:
import 'linekit/tokens.css';     // CSS 변수 토큰 + .lk-box / .lk-rule 유틸리티
import 'linekit/base.css';       // (선택) 전역 문서 기본값
import 'linekit/components.css'; // 컴포넌트 스타일 (.lk-*)`,
        en: `import 'linekit/styles.css'; // tokens + base + all components

// Or import them separately:
import 'linekit/tokens.css';     // CSS variable tokens + .lk-box / .lk-rule utilities
import 'linekit/base.css';       // (optional) global document defaults
import 'linekit/components.css'; // component styles (.lk-*)`,
      }}</Code>

      <h3 className="g-h3">{t.firstTitle}</h3>
      <Demo>
        <div className="g-row">
          <Button>{t.save}</Button>
          <Button variant="dashed">{t.saveDraft}</Button>
          <Badge variant="double" marker numeric>
            REV-04
          </Badge>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Badge, Button } from 'linekit';
import 'linekit/styles.css';

export function Toolbar() {
  return (
    <div>
      <Button>저장</Button>
      <Button variant="dashed">임시 저장</Button>
      <Badge variant="double" marker numeric>REV-04</Badge>
    </div>
  );
}`,
        en: `import { Badge, Button } from 'linekit';
import 'linekit/styles.css';

export function Toolbar() {
  return (
    <div>
      <Button>Save</Button>
      <Button variant="dashed">Save draft</Button>
      <Badge variant="double" marker numeric>REV-04</Badge>
    </div>
  );
}`,
      }}</Code>
      <p className="g-note">{t.note}</p>
    </Section>
  );
}
