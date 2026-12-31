import { useState } from 'react';
import {
  Tag,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  filters: string[];
  closeLabel: (label: string) => string;
  categories: string[];
  disabled: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '정적인 Badge와 달리 닫거나 체크할 수 있는 라벨입니다. closable이면 닫기 버튼이 붙고(태그는 스스로 사라지지 않으니 onClose에서 목록을 갱신하세요), checkable이면 aria-pressed 토글 버튼이 되어 체크 시 프레임이 굵어지고 마커에 안쪽 사각이 생깁니다.',
    filters: ['평면도', '입면도', '단면도'],
    closeLabel: (label) => `${label} 태그 닫기`,
    categories: ['구조', '설비', '전기'],
    disabled: '비활성',
    props: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '테두리 선의 종류'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['icon', 'ReactNode', '—', '라벨 앞 슬롯. 장식용(aria-hidden)'],
      ['closable', 'boolean', 'onClose가 있으면 true', '닫기 버튼 표시'],
      ['onClose', '(event) => void', '—', '닫기 버튼을 눌렀을 때 호출. 태그는 스스로 숨지 않음'],
      ['closeLabel', 'string', "'{라벨} 태그 닫기'", '닫기 버튼의 접근성 이름. 현지화해서 전달'],
      ['checkable', 'boolean', 'checked 계열 prop이 있으면 true', '라벨을 aria-pressed 토글 버튼으로 만듦'],
      ['checked / defaultChecked', 'boolean', '— / false', '제어 / 비제어 체크 상태'],
      ['onCheckedChange', '(checked) => void', '—', '체크 상태가 바뀔 때 호출'],
      ['disabled', 'boolean', 'false', '토글과 닫기 버튼 비활성화, 프레임 흐려짐'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A label that can close or toggle, unlike the static Badge. closable adds a close button (the tag does not hide itself — update your list in onClose), and checkable turns the label into an aria-pressed toggle whose frame thickens and whose marker gains an inner square while checked.',
    filters: ['Floor plan', 'Elevation', 'Section'],
    closeLabel: (label) => `Close ${label} tag`,
    categories: ['Structure', 'HVAC', 'Electrical'],
    disabled: 'disabled',
    props: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", 'Border line style'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['icon', 'ReactNode', '—', 'Leading slot; decorative (aria-hidden)'],
      ['closable', 'boolean', 'true when onClose is given', 'Show the close button'],
      ['onClose', '(event) => void', '—', 'Called when the close button is pressed; the tag does not hide itself'],
      ['closeLabel', 'string', "'Close {label} tag'", 'Accessible name of the close button; pass a localized string'],
      ['checkable', 'boolean', 'true when a checked prop is given', 'Turn the label into an aria-pressed toggle button'],
      ['checked / defaultChecked', 'boolean', '— / false', 'Controlled / uncontrolled checked state'],
      ['onCheckedChange', '(checked) => void', '—', 'Called when the checked state changes'],
      ['disabled', 'boolean', 'false', 'Disables the toggle and close buttons and fades the frame'],
    ],
  },
};

export function TagSection() {
  const t = useStrings(STRINGS);
  const [removedFilters, setRemovedFilters] = useState<ReadonlySet<number>>(
    new Set()
  );
  const [checkedCategories, setCheckedCategories] = useState<boolean[]>([
    true,
    false,
    false,
  ]);

  return (
    <Section
      id="tag"
      no="40"
      title="Tag"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Tag variant="default">default</Tag>
            <Tag variant="strong">strong</Tag>
            <Tag variant="dashed">dashed</Tag>
            <Tag variant="soft">soft</Tag>
            <Tag variant="double">double</Tag>
          </div>
          <div className="g-row">
            <Tag size="sm">sm</Tag>
            <Tag size="md">md</Tag>
            <Tag size="lg">lg</Tag>
            <Tag disabled checkable>
              {t.disabled}
            </Tag>
          </div>
          <div className="g-row">
            {t.filters.map((label, index) =>
              removedFilters.has(index) ? null : (
                <Tag
                  key={label}
                  closable
                  closeLabel={t.closeLabel(label)}
                  onClose={() =>
                    setRemovedFilters((prev) => new Set(prev).add(index))
                  }
                >
                  {label}
                </Tag>
              )
            )}
          </div>
          <div className="g-row">
            {t.categories.map((label, index) => (
              <Tag
                key={label}
                checkable
                checked={checkedCategories[index] ?? false}
                onCheckedChange={(next) =>
                  setCheckedCategories((prev) =>
                    prev.map((value, i) => (i === index ? next : value))
                  )
                }
              >
                {label}
              </Tag>
            ))}
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Tag } from 'linekit';

<Tag closable closeLabel="평면도 태그 닫기" onClose={() => remove('평면도')}>
  평면도
</Tag>
<Tag checkable checked={checked} onCheckedChange={setChecked}>
  구조
</Tag>
<Tag variant="dashed" size="sm">검토 중</Tag>`,
        en: `import { Tag } from 'linekit';

<Tag closable closeLabel="Close Floor plan tag" onClose={() => remove('Floor plan')}>
  Floor plan
</Tag>
<Tag checkable checked={checked} onCheckedChange={setChecked}>
  Structure
</Tag>
<Tag variant="dashed" size="sm">In review</Tag>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
