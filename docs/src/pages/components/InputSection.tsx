import { useState } from 'react';
import {
  Divider,
  Input,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  sizesLabel: string;
  lead: string;
  drawingName: string;
  drawingPlaceholder: string;
  helperText: string;
  dimensionLabel: string;
  underlinePlaceholder: string;
  dashedPlaceholder: string;
  errorLabel: string;
  errorValue: string;
  errorMessage: string;
  disabledLabel: string;
  sizeAriaLabel: (size: string) => string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    sizesLabel: '크기',
    lead: 'label·helperText·error를 내장한 텍스트 입력입니다. error는 role="alert"와 aria-describedby로 자동 연결됩니다.',
    drawingName: '도면명',
    drawingPlaceholder: '예: A-101 평면도',
    helperText: '입력값은 이 데모 안에서만 유지됩니다.',
    dimensionLabel: '치수 (MM)',
    underlinePlaceholder: '하단 직선만',
    dashedPlaceholder: '점선 박스',
    errorLabel: '오류 상태',
    errorValue: '잘못된 값',
    errorMessage: '허용 범위를 벗어났습니다.',
    disabledLabel: '비활성',
    sizeAriaLabel: (size) => `${size} 크기`,
    rows: [
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", '박스 / 하단 직선 / 점선 박스'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. error 시 aria-invalid 자동'],
      ['leftSlot / rightSlot', 'ReactNode', '—', '입력 안쪽 좌우 슬롯 (장식용, aria-hidden)'],
      ['numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
      ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
      ['...rest', 'InputHTMLAttributes', '—', '네이티브 input 속성 그대로'],
    ],
  },
  en: {
    en: '컴포넌트',
    sizesLabel: 'Sizes',
    lead: 'A text input with built-in label, helperText, and error. The error is wired up automatically with role="alert" and aria-describedby.',
    drawingName: 'Drawing name',
    drawingPlaceholder: 'e.g. A-101 Floor plan',
    helperText: 'The value is kept only within this demo.',
    dimensionLabel: 'Dimension (MM)',
    underlinePlaceholder: 'Bottom line only',
    dashedPlaceholder: 'Dashed box',
    errorLabel: 'Error state',
    errorValue: 'Invalid value',
    errorMessage: 'Out of the allowed range.',
    disabledLabel: 'Disabled',
    sizeAriaLabel: (size) => `${size} size`,
    rows: [
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Box / bottom line / dashed box'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['label / helperText / error', 'ReactNode', '—', 'Label, helper text, and error. aria-invalid is set automatically when error is present'],
      ['leftSlot / rightSlot', 'ReactNode', '—', 'Slots inside the input on the left and right (decorative, aria-hidden)'],
      ['numeric', 'boolean', 'false', 'tabular-nums numeral alignment'],
      ['containerClassName', 'string', '—', 'Field wrapper class'],
      ['...rest', 'InputHTMLAttributes', '—', 'Native input attributes, passed through as-is'],
    ],
  },
};

export function InputSection() {
  const t = useStrings(STRINGS);
  const [value, setValue] = useState('');
  return (
    <Section
      id="input"
      no="09"
      title="Input"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <Input
            label={t.drawingName}
            placeholder={t.drawingPlaceholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            helperText={t.helperText}
          />
          <Input label={t.dimensionLabel} placeholder="1,200.0" numeric rightSlot="MM" />
          <Input label="underline" variant="underline" placeholder={t.underlinePlaceholder} />
          <Input label="dashed" variant="dashed" placeholder={t.dashedPlaceholder} leftSlot="◇" />
          <Input
            label={t.errorLabel}
            defaultValue={t.errorValue}
            error={t.errorMessage}
          />
          <Input label={t.disabledLabel} placeholder={t.disabledLabel} disabled />
        </div>
        <Divider variant="dashed" label={t.sizesLabel} />
        <div className="g-row" style={{ alignItems: 'flex-end' }}>
          <Input size="sm" placeholder="sm" aria-label={t.sizeAriaLabel('sm')} />
          <Input size="md" placeholder="md" aria-label={t.sizeAriaLabel('md')} />
          <Input size="lg" placeholder="lg" aria-label={t.sizeAriaLabel('lg')} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Input } from 'linekit';

<Input
  label="도면명"
  placeholder="예: A-101 평면도"
  helperText="도면 번호를 포함해 입력하세요."
/>
<Input label="치수" numeric rightSlot="MM" />
<Input label="이메일" error="형식이 올바르지 않습니다." />`,
        en: `import { Input } from 'linekit';

<Input
  label="Drawing name"
  placeholder="e.g. A-101 Floor plan"
  helperText="Include the drawing number."
/>
<Input label="Dimension" numeric rightSlot="MM" />
<Input label="Email" error="The format is not valid." />`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
