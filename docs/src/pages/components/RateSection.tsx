import { useState } from 'react';
import {
  Divider,
  Rate,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  sizesLabel: string;
  variantsLabel: string;
  lead: string;
  qualityLabel: string;
  qualityHelper: (value: number) => string;
  halfLabel: string;
  halfHelper: string;
  readOnlyLabel: string;
  disabledLabel: string;
  ariaLabel: string;
  valueText: (value: number, count: number) => string;
  sizeAriaLabel: (size: string) => string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    sizesLabel: '크기',
    variantsLabel: '변형',
    lead: '별 대신 각진 사각 마크로 평점을 표시합니다. 선택된 마크는 채움이 아니라 해칭(사선 패턴)으로, 반쪽 마크는 왼쪽 절반만 해칭으로 표시됩니다. 전체가 하나의 role="slider"라 방향키로 1씩(allowHalf면 0.5씩), Home은 0, End는 최대값으로 움직입니다.',
    qualityLabel: '도면 품질',
    qualityHelper: (value) => `현재 ${value} / 5 — 같은 마크를 다시 누르면 0으로 지워집니다.`,
    halfLabel: '반쪽 허용',
    halfHelper: '마크의 왼쪽 절반을 누르면 0.5 단위로 선택됩니다.',
    readOnlyLabel: '읽기 전용',
    disabledLabel: '비활성',
    ariaLabel: '평점',
    valueText: (value, count) => `${count}점 만점에 ${value}점`,
    sizeAriaLabel: (size) => `${size} 크기 평점`,
    note: 'variant는 빈 마크의 프레임 선만 바꿉니다: default는 실선, dashed는 점선, double은 이중선입니다.',
    props: [
      ['value / defaultValue / onValueChange', 'number', '— / 0', '제어/비제어 값 (0–count)'],
      ['count', 'number', '5', '사각 마크 개수. aria-valuemax'],
      ['allowHalf', 'boolean', 'false', '0.5 단위 허용. 마크 왼쪽 절반 해칭'],
      ['allowClear', 'boolean', 'true', '현재 값을 다시 누르면 0으로 지움'],
      ['onHoverChange', '(value: number | null) => void', '—', '호버 중인 값. 벗어나면 null'],
      ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. label이 slider 이름이 됨'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", '빈 마크 프레임 선의 종류'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '마크 크기'],
      ['readOnly / disabled', 'boolean', 'false', '읽기 전용(포커스 가능) / 비활성'],
      ['ariaLabel', 'string', "'평점'", 'label이 없을 때 slider의 접근성 이름'],
      ['formatValueText', '(value, count) => string', '`${value} / ${count}`', 'aria-valuetext 포맷'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    sizesLabel: 'Sizes',
    variantsLabel: 'Variants',
    lead: 'A rating drawn as square line marks instead of stars. Chosen marks are hatched (diagonal line pattern), never filled, and a half mark hatches only its left half. The whole control is one role="slider": arrows move by 1 (0.5 with allowHalf), Home clears to 0, End jumps to the maximum.',
    qualityLabel: 'Drawing quality',
    qualityHelper: (value) => `Now ${value} / 5 — click the same mark again to clear to 0.`,
    halfLabel: 'Half marks allowed',
    halfHelper: 'Click the left half of a mark to pick a 0.5 step.',
    readOnlyLabel: 'Read only',
    disabledLabel: 'Disabled',
    ariaLabel: 'Rating',
    valueText: (value, count) => `${value} out of ${count}`,
    sizeAriaLabel: (size) => `${size} size rating`,
    note: 'variant only changes the empty-mark frame: default is solid, dashed is dashed, double is a double line.',
    props: [
      ['value / defaultValue / onValueChange', 'number', '— / 0', 'Controlled/uncontrolled value, 0–count'],
      ['count', 'number', '5', 'Number of square marks; aria-valuemax'],
      ['allowHalf', 'boolean', 'false', 'Allow 0.5 steps, hatched on the left half'],
      ['allowClear', 'boolean', 'true', 'Clicking the current value again clears to 0'],
      ['onHoverChange', '(value: number | null) => void', '—', 'Hovered value, or null when the pointer leaves'],
      ['label / helperText / error', 'ReactNode', '—', 'Label, helper text, and error. The label names the slider'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", 'Frame line of the empty marks'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Mark size'],
      ['readOnly / disabled', 'boolean', 'false', 'Read-only (still focusable) / disabled'],
      ['ariaLabel', 'string', "'Rating'", 'Accessible name of the slider when no label is given'],
      ['formatValueText', '(value, count) => string', '`${value} / ${count}`', 'Formats aria-valuetext'],
    ],
  },
};

export function RateSection() {
  const t = useStrings(STRINGS);
  const [quality, setQuality] = useState(3);
  const [half, setHalf] = useState(2.5);
  const variants = ['default', 'dashed', 'double'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;
  return (
    <Section
      id="rate"
      no="36"
      title="Rate"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <Rate
            label={t.qualityLabel}
            value={quality}
            onValueChange={setQuality}
            helperText={t.qualityHelper(quality)}
            ariaLabel={t.ariaLabel}
            formatValueText={t.valueText}
          />
          <Rate
            label={t.halfLabel}
            value={half}
            onValueChange={setHalf}
            allowHalf
            helperText={t.halfHelper}
            ariaLabel={t.ariaLabel}
            formatValueText={t.valueText}
          />
          <Rate
            label={t.readOnlyLabel}
            defaultValue={4}
            readOnly
            ariaLabel={t.ariaLabel}
            formatValueText={t.valueText}
          />
          <Rate
            label={t.disabledLabel}
            defaultValue={2}
            disabled
            ariaLabel={t.ariaLabel}
            formatValueText={t.valueText}
          />
        </div>
        <Divider variant="dashed" label={t.variantsLabel} />
        <div className="g-stack">
          {variants.map((variant) => (
            <Rate
              key={variant}
              variant={variant}
              label={`variant="${variant}"`}
              defaultValue={3}
              ariaLabel={t.ariaLabel}
              formatValueText={t.valueText}
            />
          ))}
        </div>
        <Divider variant="dashed" label={t.sizesLabel} />
        <div className="g-stack">
          {sizes.map((size) => (
            <Rate
              key={size}
              size={size}
              ariaLabel={t.sizeAriaLabel(size)}
              defaultValue={3}
              formatValueText={t.valueText}
            />
          ))}
        </div>
      </Demo>
      <Code>{{
        ko: `import { Rate } from 'linekit';

const [quality, setQuality] = useState(3);

<Rate label="도면 품질" value={quality} onValueChange={setQuality} />
<Rate label="반쪽 허용" allowHalf defaultValue={2.5} />
<Rate variant="double" size="lg" count={10} />`,
        en: `import { Rate } from 'linekit';

const [quality, setQuality] = useState(3);

<Rate label="Drawing quality" value={quality} onValueChange={setQuality} />
<Rate label="Allow half" allowHalf defaultValue={2.5} />
<Rate variant="double" size="lg" count={10} />`,
      }}</Code>
      <PropsTable rows={t.props} note={t.note} />
    </Section>
  );
}
