import {
  Skeleton,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '로딩 중 자리를 점선 프레임으로 표시합니다. aria-hidden으로 스크린리더에서는 숨겨집니다.',
    props: [
      ['variant', "'default' | 'text' | 'rule'", "'default'", '박스 / 텍스트 줄 / 가로선 형태'],
      ['width / height', 'CSSProperties width/height', '—', '크기 지정'],
      ['lines', 'number', '—', '2 이상이면 점선 줄 스택 (마지막 줄 72% 너비)'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Marks loading placeholders with a dashed frame. Hidden from screen readers via aria-hidden.',
    props: [
      ['variant', "'default' | 'text' | 'rule'", "'default'", 'Box / text line / horizontal rule shape'],
      ['width / height', 'CSSProperties width/height', '—', 'Size'],
      ['lines', 'number', '—', 'At 2 or more, a stack of dashed lines (last line 72% wide)'],
    ],
  },
};

export function SkeletonSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="skeleton"
      no="23"
      title="Skeleton"
      en={t.subtitle}
      lead={t.lead}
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
      <PropsTable rows={t.props} />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* App shell: sidebar + single-page scroll with hash anchors           */
/* ------------------------------------------------------------------ */
