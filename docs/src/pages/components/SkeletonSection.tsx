import {
  Skeleton,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function SkeletonSection() {
  return (
    <Section
      id="skeleton"
      no="23"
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

