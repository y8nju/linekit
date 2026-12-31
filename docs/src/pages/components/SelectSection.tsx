import { useState } from 'react';
import {
  Select,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  drawingLabel: string;
  drawingPlaceholder: string;
  architectureGroup: string;
  planOption: string;
  elevationOption: string;
  structureGroup: string;
  foundationOption: string;
  framingOption: string;
  selected: (value: string) => string;
  groupExample: string;
  choosePlaceholder: string;
  option1: string;
  option2: string;
  errorLabel: string;
  errorMessage: string;
  disabledLabel: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '네이티브 select에 레드 선형 화살표를 입힌 컴포넌트입니다. options 배열과 그룹(optgroup)을 모두 지원합니다.',
    drawingLabel: '도면 선택',
    drawingPlaceholder: '도면을 고르세요',
    architectureGroup: '건축',
    planOption: 'A-101 평면도',
    elevationOption: 'A-201 입면도',
    structureGroup: '구조',
    foundationOption: 'S-101 기초도',
    framingOption: 'S-102 골조도',
    selected: (value) => `선택됨: ${value}`,
    groupExample: '그룹 옵션 예시',
    choosePlaceholder: '선택',
    option1: '옵션 1',
    option2: '옵션 2',
    errorLabel: '오류 상태',
    errorMessage: '필수 항목입니다.',
    disabledLabel: '비활성',
    rows: [
      ['options', 'readonly (SelectOption | SelectOptionGroup)[]', '—', '옵션 배열. 그룹은 optgroup으로 렌더링. children 직접 전달도 가능'],
      ['placeholder', 'string', '—', 'value=""인 첫 옵션'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'A native select dressed with a red line-style arrow. Supports both an options array and groups (optgroup).',
    drawingLabel: 'Select a drawing',
    drawingPlaceholder: 'Choose a drawing',
    architectureGroup: 'Architecture',
    planOption: 'A-101 Floor plan',
    elevationOption: 'A-201 Elevation',
    structureGroup: 'Structure',
    foundationOption: 'S-101 Foundation plan',
    framingOption: 'S-102 Framing plan',
    selected: (value) => `Selected: ${value}`,
    groupExample: 'Grouped options example',
    choosePlaceholder: 'Select',
    option1: 'Option 1',
    option2: 'Option 2',
    errorLabel: 'Error state',
    errorMessage: 'This field is required.',
    disabledLabel: 'Disabled',
    rows: [
      ['options', 'readonly (SelectOption | SelectOptionGroup)[]', '—', 'Options array. Groups render as optgroup. Children can also be passed directly'],
      ['placeholder', 'string', '—', 'First option with value=""'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Same variants as Input'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['label / helperText / error', 'ReactNode', '—', 'Same field composition as Input'],
    ],
  },
};

export function SelectSection() {
  const t = useStrings(STRINGS);
  const [sheet, setSheet] = useState('');
  return (
    <Section
      id="select"
      no="10"
      title="Select"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <Select
            label={t.drawingLabel}
            placeholder={t.drawingPlaceholder}
            value={sheet}
            onChange={(e) => setSheet(e.target.value)}
            options={[
              {
                label: t.architectureGroup,
                options: [
                  { value: 'a101', label: t.planOption },
                  { value: 'a201', label: t.elevationOption },
                ],
              },
              {
                label: t.structureGroup,
                options: [
                  { value: 's101', label: t.foundationOption },
                  { value: 's102', label: t.framingOption, disabled: true },
                ],
              },
            ]}
            helperText={sheet ? t.selected(sheet) : t.groupExample}
          />
          <Select
            label="underline"
            variant="underline"
            placeholder={t.choosePlaceholder}
            options={[
              { value: '1', label: t.option1 },
              { value: '2', label: t.option2 },
            ]}
          />
          <Select
            label={t.errorLabel}
            error={t.errorMessage}
            placeholder={t.choosePlaceholder}
            options={[{ value: '1', label: t.option1 }]}
          />
          <Select label={t.disabledLabel} disabled placeholder={t.disabledLabel} options={[]} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Select } from 'linekit';

<Select
  label="도면 선택"
  placeholder="도면을 고르세요"
  options={[
    { label: '건축', options: [{ value: 'a101', label: 'A-101 평면도' }] },
    { value: 'etc', label: '기타' },
  ]}
/>`,
        en: `import { Select } from 'linekit';

<Select
  label="Select a drawing"
  placeholder="Choose a drawing"
  options={[
    { label: 'Architecture', options: [{ value: 'a101', label: 'A-101 Floor plan' }] },
    { value: 'etc', label: 'Other' },
  ]}
/>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
