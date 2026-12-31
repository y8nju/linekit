import { useState } from 'react';
import {
  Divider,
  InputNumber,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  sizesLabel: string;
  variantsLabel: string;
  lead: string;
  quantityLabel: string;
  quantityHelper: string;
  priceLabel: string;
  priceHelper: string;
  ratioLabel: string;
  errorLabel: string;
  errorMessage: string;
  disabledLabel: string;
  readOnlyLabel: string;
  decrementLabel: string;
  incrementLabel: string;
  sizeAriaLabel: (size: string) => string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    sizesLabel: '크기',
    variantsLabel: '변형',
    lead: '− / + 스테퍼가 붙은 숫자 입력입니다. role="spinbutton" 텍스트 필드라 formatter/parser로 천 단위 구분 같은 표시를 만들 수 있고, aria-valuenow/min/max를 노출합니다. 빈 값은 null로 커밋되고, min/max 클램프와 재포맷은 blur 시점에 일어납니다.',
    quantityLabel: '수량',
    quantityHelper: '방향키 위/아래로 1씩, Shift와 함께 누르면 10씩 움직입니다.',
    priceLabel: '금액',
    priceHelper: 'formatter/parser로 천 단위 구분을 표시합니다.',
    ratioLabel: '축척 비율',
    errorLabel: '오류 상태',
    errorMessage: '허용 범위를 벗어났습니다.',
    disabledLabel: '비활성',
    readOnlyLabel: '읽기 전용',
    decrementLabel: '값 감소',
    incrementLabel: '값 증가',
    sizeAriaLabel: (size) => `${size} 크기`,
    note: 'variant는 프레임 선의 종류만 바꿉니다: default는 실선 박스, underline은 밑줄, dashed는 점선 박스입니다.',
    props: [
      ['value / defaultValue / onValueChange', 'number | null', '— / null', '제어/비제어 값. 빈 값은 null. onChange도 그대로 전달됨'],
      ['min / max / step', 'number', '— / — / 1', '범위와 스테퍼·방향키 간격. 클램프는 blur/스테퍼 시점'],
      ['precision', 'number', 'step에서 추론', '커밋 시 유지할 소수 자릿수'],
      ['formatter / parser', '(value) => string / (text) => number | null', '—', '표시 포맷과 입력 파싱. parser가 null이면 blur 때 되돌림'],
      ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. error 시 aria-invalid 자동'],
      ['controls', 'boolean', 'true', '− / + 스테퍼 버튼 표시'],
      ['decrementLabel / incrementLabel', 'string', "'값 감소' / '값 증가'", '스테퍼 버튼의 접근성 이름'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", '프레임 선의 종류'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['disabled / readOnly', 'boolean', 'false', '비활성 / 읽기 전용 (스테퍼도 함께 잠김)'],
      ['...rest', 'InputHTMLAttributes', '—', '네이티브 input 속성 그대로 (name, placeholder, aria-label 등)'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    sizesLabel: 'Sizes',
    variantsLabel: 'Variants',
    lead: 'A numeric field with − / + steppers. It is a role="spinbutton" text field, so formatter/parser can show grouped values, and it exposes aria-valuenow/min/max. Empty text commits null; clamping to min/max and reformatting happen on blur.',
    quantityLabel: 'Quantity',
    quantityHelper: 'ArrowUp/ArrowDown move by 1, or by 10 with Shift.',
    priceLabel: 'Amount',
    priceHelper: 'formatter/parser add thousands separators.',
    ratioLabel: 'Scale ratio',
    errorLabel: 'Error state',
    errorMessage: 'Out of the allowed range.',
    disabledLabel: 'Disabled',
    readOnlyLabel: 'Read only',
    decrementLabel: 'Decrease value',
    incrementLabel: 'Increase value',
    sizeAriaLabel: (size) => `${size} size`,
    note: 'variant only changes the frame line: default is a solid box, underline is a bottom rule, dashed is a dashed box.',
    props: [
      ['value / defaultValue / onValueChange', 'number | null', '— / null', 'Controlled/uncontrolled value; empty is null. onChange is also passed through'],
      ['min / max / step', 'number', '— / — / 1', 'Range and stepper/arrow increment. Clamping happens on blur and stepping'],
      ['precision', 'number', 'inferred from step', 'Decimal places kept when committing'],
      ['formatter / parser', '(value) => string / (text) => number | null', '—', 'Display format and input parsing. A null parse reverts on blur'],
      ['label / helperText / error', 'ReactNode', '—', 'Label, helper text, and error. aria-invalid is set automatically when error is present'],
      ['controls', 'boolean', 'true', 'Show the − / + stepper buttons'],
      ['decrementLabel / incrementLabel', 'string', "'Decrease value' / 'Increase value'", 'Accessible names of the stepper buttons'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Frame line style'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['disabled / readOnly', 'boolean', 'false', 'Disabled / read-only; the steppers lock too'],
      ['...rest', 'InputHTMLAttributes', '—', 'Native input attributes, passed through as-is (name, placeholder, aria-label, …)'],
    ],
  },
};

export function InputNumberSection() {
  const t = useStrings(STRINGS);
  const [quantity, setQuantity] = useState<number | null>(3);
  const [price, setPrice] = useState<number | null>(12000);
  const variants = ['default', 'underline', 'dashed'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;
  const stepperLabels = {
    decrementLabel: t.decrementLabel,
    incrementLabel: t.incrementLabel,
  };
  return (
    <Section
      id="input-number"
      no="34"
      title="InputNumber"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <InputNumber
            label={t.quantityLabel}
            value={quantity}
            onValueChange={setQuantity}
            min={0}
            max={99}
            helperText={t.quantityHelper}
            {...stepperLabels}
          />
          <InputNumber
            label={t.priceLabel}
            value={price}
            onValueChange={setPrice}
            min={0}
            step={1000}
            formatter={(value) => value.toLocaleString('en-US')}
            parser={(text) => {
              const parsed = Number(text.replace(/[,\s]/g, ''));
              return Number.isFinite(parsed) ? parsed : null;
            }}
            helperText={t.priceHelper}
            {...stepperLabels}
          />
          <InputNumber
            label={t.ratioLabel}
            defaultValue={0.5}
            min={0}
            max={1}
            step={0.1}
            precision={2}
            {...stepperLabels}
          />
          <InputNumber
            label={t.errorLabel}
            defaultValue={120}
            max={100}
            error={t.errorMessage}
            {...stepperLabels}
          />
          <InputNumber label={t.disabledLabel} defaultValue={10} disabled {...stepperLabels} />
          <InputNumber label={t.readOnlyLabel} defaultValue={10} readOnly {...stepperLabels} />
        </div>
        <Divider variant="dashed" label={t.variantsLabel} />
        <div className="g-stack">
          {variants.map((variant) => (
            <InputNumber
              key={variant}
              variant={variant}
              label={`variant="${variant}"`}
              defaultValue={42}
              {...stepperLabels}
            />
          ))}
        </div>
        <Divider variant="dashed" label={t.sizesLabel} />
        <div className="g-stack">
          {sizes.map((size) => (
            <InputNumber
              key={size}
              size={size}
              aria-label={t.sizeAriaLabel(size)}
              defaultValue={42}
              {...stepperLabels}
            />
          ))}
        </div>
      </Demo>
      <Code>{{
        ko: `import { InputNumber } from 'linekit';

const [quantity, setQuantity] = useState<number | null>(3);

<InputNumber
  label="수량"
  value={quantity}
  onValueChange={setQuantity}
  min={0}
  max={99}
/>
<InputNumber
  label="금액"
  step={1000}
  formatter={(value) => value.toLocaleString('en-US')}
  parser={(text) => Number(text.replace(/,/g, '')) || null}
/>
<InputNumber label="비율" variant="underline" step={0.1} precision={2} />`,
        en: `import { InputNumber } from 'linekit';

const [quantity, setQuantity] = useState<number | null>(3);

<InputNumber
  label="Quantity"
  value={quantity}
  onValueChange={setQuantity}
  min={0}
  max={99}
/>
<InputNumber
  label="Amount"
  step={1000}
  formatter={(value) => value.toLocaleString('en-US')}
  parser={(text) => Number(text.replace(/,/g, '')) || null}
/>
<InputNumber label="Ratio" variant="underline" step={0.1} precision={2} />`,
      }}</Code>
      <PropsTable rows={t.props} note={t.note} />
    </Section>
  );
}
