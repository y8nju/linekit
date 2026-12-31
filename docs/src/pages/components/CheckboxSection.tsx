import { useState } from 'react';
import {
  Checkbox,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  reviewLabel: string;
  reviewDescription: string;
  partialLabel: string;
  smallLabel: string;
  disabledLabel: string;
  disabledCheckedLabel: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '빈 사각 박스에 레드 체크 스트로크를 그립니다. Switch와 같은 onCheckedChange(checked) 콜백과 네이티브 onChange를 모두 지원합니다.',
    reviewLabel: '검수 완료',
    reviewDescription: '외곽 프레임 치수를 확인했습니다.',
    partialLabel: '부분 선택 (indeterminate)',
    smallLabel: '작은 크기',
    disabledLabel: '비활성',
    disabledCheckedLabel: '비활성 + 선택됨',
    rows: [
      ['checked / defaultChecked', 'boolean', '—', '제어 / 비제어 선택 상태'],
      ['onCheckedChange', '(checked: boolean) => void', '—', 'Switch와 같은 콜백 형태. onChange도 함께 동작'],
      ['indeterminate', 'boolean', 'false', '부분 선택 표시 (가로 스트로크)'],
      ['label / description', 'ReactNode', '—', '라벨과 설명'],
      ['size', "'sm' | 'md'", "'md'", '크기'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'Draws a red check stroke inside an empty square box. Supports both the onCheckedChange(checked) callback shared with Switch and the native onChange.',
    reviewLabel: 'Review complete',
    reviewDescription: 'Checked the outer frame dimensions.',
    partialLabel: 'Partially selected (indeterminate)',
    smallLabel: 'Small size',
    disabledLabel: 'Disabled',
    disabledCheckedLabel: 'Disabled + checked',
    rows: [
      ['checked / defaultChecked', 'boolean', '—', 'Controlled / uncontrolled checked state'],
      ['onCheckedChange', '(checked: boolean) => void', '—', 'Same callback shape as Switch. onChange works alongside it'],
      ['indeterminate', 'boolean', 'false', 'Indeterminate indicator (horizontal stroke)'],
      ['label / description', 'ReactNode', '—', 'Label and description'],
      ['size', "'sm' | 'md'", "'md'", 'Size'],
    ],
  },
};

export function CheckboxSection() {
  const t = useStrings(STRINGS);
  const [checked, setChecked] = useState(true);
  const [partial, setPartial] = useState(true);
  return (
    <Section
      id="checkbox"
      no="12"
      title="Checkbox"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Checkbox
            label={t.reviewLabel}
            description={t.reviewDescription}
            checked={checked}
            onCheckedChange={setChecked}
          />
          <Checkbox
            label={t.partialLabel}
            checked={partial}
            indeterminate={partial}
            onCheckedChange={(next) => setPartial(next)}
          />
          <Checkbox label={t.smallLabel} size="sm" defaultChecked />
          <Checkbox label={t.disabledLabel} disabled />
          <Checkbox label={t.disabledCheckedLabel} disabled defaultChecked />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Checkbox } from 'linekit';

<Checkbox
  label="검수 완료"
  description="외곽 프레임 치수를 확인했습니다."
  checked={checked}
  onCheckedChange={setChecked}
/>
<Checkbox label="전체 선택" indeterminate />`,
        en: `import { Checkbox } from 'linekit';

<Checkbox
  label="Inspection complete"
  description="Checked the outer frame dimensions."
  checked={checked}
  onCheckedChange={setChecked}
/>
<Checkbox label="Select all" indeterminate />`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
