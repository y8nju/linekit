import {
  Spinner,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  loadingLabel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '라운드 0인 사각 라인 한 변이 비어 회전합니다. role="status"와 aria-label로 로딩을 알리고, showLabel이면 라벨을 눈에 보이게도 표시합니다. 장식용이면 label={null}로 숨길 수 있습니다.',
    loadingLabel: '로딩 중',
    props: [
      ['size', "'sm' | 'md' | 'lg' | number", "'md'", '이름 크기 또는 픽셀 숫자'],
      ['label', 'string | null', "'로딩 중'", 'role="status"의 접근성 이름. null이면 장식용(aria-hidden)'],
      ['showLabel', 'boolean', 'false', '라벨을 텍스트로도 표시'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", '회전하는 사각 선의 종류'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A square outline with radius 0 and one transparent side, rotating. Announces loading via role="status" and aria-label; showLabel also renders the label as text. Pass label={null} for a purely decorative spinner.',
    loadingLabel: 'Loading',
    props: [
      ['size', "'sm' | 'md' | 'lg' | number", "'md'", 'Named size or a pixel number'],
      ['label', 'string | null', "'Loading'", 'Accessible name for role="status". null means decorative (aria-hidden)'],
      ['showLabel', 'boolean', 'false', 'Also render the label as visible text'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", 'Line style of the rotating square'],
    ],
  },
};

export function SpinnerSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="spinner"
      no="27"
      title="Spinner"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Spinner size="sm" label={t.loadingLabel} />
            <Spinner size="md" label={t.loadingLabel} />
            <Spinner size="lg" label={t.loadingLabel} />
            <Spinner size={32} label={t.loadingLabel} />
          </div>
          <div className="g-row">
            <Spinner variant="dashed" size="lg" label={t.loadingLabel} />
            <Spinner variant="double" size="lg" label={t.loadingLabel} />
            <Spinner label={t.loadingLabel} showLabel />
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Spinner } from 'linekit';

<Spinner />
<Spinner size="lg" variant="dashed" />
<Spinner size={32} label="불러오는 중" showLabel />
<Spinner label={null} /> {/* 장식용 */}`,
        en: `import { Spinner } from 'linekit';

<Spinner />
<Spinner size="lg" variant="dashed" />
<Spinner size={32} label="Loading" showLabel />
<Spinner label={null} /> {/* decorative */}`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
