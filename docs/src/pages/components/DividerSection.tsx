import {
  Divider,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  sectionLabel: string;
  lead: string;
  left: string;
  center: string;
  right: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    sectionLabel: '섹션 01',
    lead: '섹션을 나누는 선입니다. 인라인 라벨을 얹거나 세로 방향으로 쓸 수 있으며 role="separator"를 노출합니다.',
    left: '왼쪽',
    center: '가운데',
    right: '오른쪽',
    props: [
      ['orientation', "'horizontal' | 'vertical'", "'horizontal'", '방향'],
      ['variant', "'default' | 'dashed' | 'dotted' | 'double' | 'soft'", "'default'", '선의 종류'],
      ['spacing', "'none' | 'sm' | 'md' | 'lg'", "'md'", '선 주변 여백'],
      ['label', 'ReactNode', '—', '가로 구분선 인라인 라벨'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    sectionLabel: 'SECTION 01',
    lead: 'A line that separates sections. It can carry an inline label or run vertically, and exposes role="separator".',
    left: 'Left',
    center: 'Center',
    right: 'Right',
    props: [
      ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Direction'],
      ['variant', "'default' | 'dashed' | 'dotted' | 'double' | 'soft'", "'default'", 'Line style'],
      ['spacing', "'none' | 'sm' | 'md' | 'lg'", "'md'", 'Space around the line'],
      ['label', 'ReactNode', '—', 'Inline label on a horizontal divider'],
    ],
  },
};

export function DividerSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="divider"
      no="22"
      title="Divider"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Divider variant="default" spacing="none" />
          <Divider variant="dashed" spacing="none" label={t.sectionLabel} />
          <Divider variant="dotted" spacing="none" />
          <Divider variant="double" spacing="none" />
          <Divider variant="soft" spacing="none" />
          <div className="g-row" style={{ height: 56 }}>
            <span>{t.left}</span>
            <Divider orientation="vertical" spacing="sm" />
            <span>{t.center}</span>
            <Divider orientation="vertical" variant="dashed" spacing="sm" />
            <span>{t.right}</span>
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Divider } from 'linekit';

<Divider variant="dashed" label="섹션 01" />
<Divider orientation="vertical" spacing="sm" />`,
        en: `import { Divider } from 'linekit';

<Divider variant="dashed" label="SECTION 01" />
<Divider orientation="vertical" spacing="sm" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
