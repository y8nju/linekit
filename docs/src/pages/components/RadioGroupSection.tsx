import { useState, type ReactNode } from 'react';
import {
  Radio,
  RadioGroup,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: ReactNode;
  drawingLabel: string;
  selected: (value: string) => string;
  planLabel: string;
  sectionLabel: string;
  detailLabel: string;
  detailDescription: string;
  scaleLabel: string;
  disabledGroupLabel: string;
  selectedLabel: string;
  unselectedLabel: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: (
      <>
        네이티브 radio input 기반이라 폼 제출과 스크린리더가 그대로 동작합니다.
        방향키(<span className="g-kbd">↑</span>{' '}
        <span className="g-kbd">↓</span> <span className="g-kbd">Home</span>{' '}
        <span className="g-kbd">End</span>)로 이동하면 선택이 포커스를 따라갑니다.
      </>
    ),
    drawingLabel: '도면 종류',
    selected: (value) => `선택됨: ${value}`,
    planLabel: '평면도',
    sectionLabel: '단면도',
    detailLabel: '상세도',
    detailDescription: '준비 중',
    scaleLabel: '축척 (horizontal)',
    disabledGroupLabel: '비활성 그룹',
    selectedLabel: '선택됨',
    unselectedLabel: '미선택',
    rows: [
      ['value / defaultValue', 'string', '—', '제어 / 비제어 선택값'],
      ['onValueChange', '(value: string) => void', '—', '선택 변경 콜백'],
      ['name', 'string', '자동 생성', '네이티브 input name (폼 제출용)'],
      ['orientation', "'vertical' | 'horizontal'", "'vertical'", '배치 방향'],
      ['label / helperText / error', 'ReactNode', '—', '그룹 라벨·도움말·오류 (radiogroup에 연결)'],
      ['disabled / size', "boolean / 'sm' | 'md'", "false / 'md'", '그룹 전체 비활성 / 크기'],
      ['Radio: value / label / description', 'string / ReactNode', '—', '개별 항목. disabled·size 개별 지정 가능'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: (
      <>
        Built on native radio inputs, so form submission and screen readers work
        as-is. Moving with the arrow keys (<span className="g-kbd">↑</span>{' '}
        <span className="g-kbd">↓</span> <span className="g-kbd">Home</span>{' '}
        <span className="g-kbd">End</span>) moves the selection along with focus.
      </>
    ),
    drawingLabel: 'Drawing type',
    selected: (value) => `Selected: ${value}`,
    planLabel: 'Floor plan',
    sectionLabel: 'Section',
    detailLabel: 'Detail',
    detailDescription: 'Coming soon',
    scaleLabel: 'Scale (horizontal)',
    disabledGroupLabel: 'Disabled group',
    selectedLabel: 'Selected',
    unselectedLabel: 'Not selected',
    rows: [
      ['value / defaultValue', 'string', '—', 'Controlled / uncontrolled selected value'],
      ['onValueChange', '(value: string) => void', '—', 'Selection change callback'],
      ['name', 'string', 'auto-generated', 'Native input name (for form submission)'],
      ['orientation', "'vertical' | 'horizontal'", "'vertical'", 'Layout direction'],
      ['label / helperText / error', 'ReactNode', '—', 'Group label, helper text, and error (wired to the radiogroup)'],
      ['disabled / size', "boolean / 'sm' | 'md'", "false / 'md'", 'Disable the whole group / size'],
      ['Radio: value / label / description', 'string / ReactNode', '—', 'Individual item. disabled and size can be set per item'],
    ],
  },
};

export function RadioGroupSection() {
  const t = useStrings(STRINGS);
  const [drawing, setDrawing] = useState('plan');
  const [scale, setScale] = useState('100');
  return (
    <Section
      id="radio-group"
      no="14"
      title="RadioGroup"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <RadioGroup
            label={t.drawingLabel}
            value={drawing}
            onValueChange={setDrawing}
            helperText={t.selected(drawing)}
          >
            <Radio value="plan" label={t.planLabel} description="A-101" />
            <Radio value="section" label={t.sectionLabel} description="A-201" />
            <Radio value="detail" label={t.detailLabel} disabled description={t.detailDescription} />
          </RadioGroup>
          <div className="g-stack">
            <RadioGroup
              label={t.scaleLabel}
              orientation="horizontal"
              value={scale}
              onValueChange={setScale}
            >
              <Radio value="50" label="1/50" />
              <Radio value="100" label="1/100" />
              <Radio value="200" label="1/200" />
            </RadioGroup>
            <RadioGroup label={t.disabledGroupLabel} disabled defaultValue="a">
              <Radio value="a" label={t.selectedLabel} />
              <Radio value="b" label={t.unselectedLabel} />
            </RadioGroup>
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Radio, RadioGroup } from 'linekit';

<RadioGroup label="도면 종류" value={drawing} onValueChange={setDrawing}>
  <Radio value="plan" label="평면도" description="A-101" />
  <Radio value="section" label="단면도" description="A-201" />
</RadioGroup>`,
        en: `import { Radio, RadioGroup } from 'linekit';

<RadioGroup label="Drawing type" value={drawing} onValueChange={setDrawing}>
  <Radio value="plan" label="Floor plan" description="A-101" />
  <Radio value="section" label="Section" description="A-201" />
</RadioGroup>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
