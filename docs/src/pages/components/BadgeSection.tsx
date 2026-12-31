import {
  Badge,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  strikethrough: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '작은 각진 태그입니다. marker는 빈 사각 프레임 마커를, numeric은 tabular 숫자를 적용합니다.',
    strikethrough: '취소선',
    rows: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '테두리 선의 종류'],
      ['size', "'sm' | 'md'", "'md'", '크기'],
      ['marker', 'boolean', 'false', '라벨 앞 빈 사각 마커'],
      ['numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
      ['strikethrough', 'boolean', 'false', '취소선'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'A small, sharp-cornered tag. marker adds an empty square frame marker, and numeric applies tabular numerals.',
    strikethrough: 'strikethrough',
    rows: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", 'Border line style'],
      ['size', "'sm' | 'md'", "'md'", 'Size'],
      ['marker', 'boolean', 'false', 'Empty square marker before the label'],
      ['numeric', 'boolean', 'false', 'tabular-nums numeral alignment'],
      ['strikethrough', 'boolean', 'false', 'Strikethrough'],
    ],
  },
};

export function BadgeSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="badge"
      no="08"
      title="Badge"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Badge variant="default">default</Badge>
            <Badge variant="strong">strong</Badge>
            <Badge variant="dashed">dashed</Badge>
            <Badge variant="soft">soft</Badge>
            <Badge variant="double">double</Badge>
          </div>
          <div className="g-row">
            <Badge marker>marker</Badge>
            <Badge numeric>1,200.0 MM</Badge>
            <Badge strikethrough>{t.strikethrough}</Badge>
            <Badge size="sm">sm</Badge>
            <Badge size="md">md</Badge>
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Badge } from 'linekit';

<Badge variant="double" marker numeric>REV-04</Badge>
<Badge variant="dashed">검토 중</Badge>
<Badge strikethrough>폐기</Badge>`,
        en: `import { Badge } from 'linekit';

<Badge variant="double" marker numeric>REV-04</Badge>
<Badge variant="dashed">In review</Badge>
<Badge strikethrough>Discarded</Badge>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
