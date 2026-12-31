import { useState } from 'react';
import {
  Divider,
  Slider,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  sizesLabel: string;
  variantsLabel: string;
  lead: string;
  opacityLabel: string;
  opacityHelper: string;
  scaleLabel: string;
  errorLabel: string;
  errorMessage: string;
  disabledLabel: string;
  sizeAriaLabel: (size: string) => string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    sizesLabel: '크기',
    variantsLabel: '변형',
    lead: '네이티브 input[type="range"] 기반 슬라이더입니다. 키보드 조작(방향키·Home/End·PageUp/PageDown)과 slider 의미는 플랫폼이 제공합니다. 썸은 빈 사각, 트랙은 선이며, 지난 구간은 채움이 아니라 굵은 선·해칭으로 표시됩니다.',
    opacityLabel: '불투명도',
    opacityHelper: '방향키로 1씩, PageUp/PageDown으로 크게 움직입니다.',
    scaleLabel: '축척 단계',
    errorLabel: '오류 상태',
    errorMessage: '허용 범위를 벗어났습니다.',
    disabledLabel: '비활성',
    sizeAriaLabel: (size) => `${size} 크기`,
    note: 'variant는 트랙 선의 종류만 바꿉니다: default는 실선, dashed는 점선, double은 이중선입니다.',
    props: [
      ['value / defaultValue / onValueChange', 'number / number / (value) => void', '— / min', '제어/비제어 값. onChange도 그대로 전달됨'],
      ['min / max / step', 'number', '0 / 100 / 1', '범위와 간격'],
      ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. error 시 aria-invalid 자동'],
      ['showValue / formatValue', 'boolean / (value) => ReactNode', 'false', '현재 값 표시와 포맷. 문자열이면 aria-valuetext에도 사용'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", '트랙 선의 종류'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['disabled', 'boolean', 'false', '비활성'],
      ['...rest', 'InputHTMLAttributes', '—', '네이티브 input 속성 그대로 (name, aria-label 등)'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    sizesLabel: 'Sizes',
    variantsLabel: 'Variants',
    lead: 'A slider built on a native input[type="range"], so keyboard support (arrows, Home/End, PageUp/PageDown) and slider semantics come from the platform. The thumb is an empty square and the track is a line; the elapsed portion is a heavier line or hatching, never a fill.',
    opacityLabel: 'Opacity',
    opacityHelper: 'Arrow keys move by 1; PageUp/PageDown move in larger steps.',
    scaleLabel: 'Scale step',
    errorLabel: 'Error state',
    errorMessage: 'Out of the allowed range.',
    disabledLabel: 'Disabled',
    sizeAriaLabel: (size) => `${size} size`,
    note: 'variant only changes the track line: default is solid, dashed is dashed, double is a double line.',
    props: [
      ['value / defaultValue / onValueChange', 'number / number / (value) => void', '— / min', 'Controlled/uncontrolled value. onChange is also passed through'],
      ['min / max / step', 'number', '0 / 100 / 1', 'Range and increment'],
      ['label / helperText / error', 'ReactNode', '—', 'Label, helper text, and error. aria-invalid is set automatically when error is present'],
      ['showValue / formatValue', 'boolean / (value) => ReactNode', 'false', 'Show the current value and format it. Strings also feed aria-valuetext'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", 'Track line style'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['disabled', 'boolean', 'false', 'Disabled'],
      ['...rest', 'InputHTMLAttributes', '—', 'Native input attributes, passed through as-is (name, aria-label, …)'],
    ],
  },
};

export function SliderSection() {
  const t = useStrings(STRINGS);
  const [opacity, setOpacity] = useState(40);
  const [scale, setScale] = useState(3);
  const variants = ['default', 'dashed', 'double'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;
  return (
    <Section
      id="slider"
      no="31"
      title="Slider"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <Slider
            label={t.opacityLabel}
            value={opacity}
            onValueChange={setOpacity}
            showValue
            formatValue={(value) => `${value}%`}
            helperText={t.opacityHelper}
          />
          <Slider
            label={t.scaleLabel}
            value={scale}
            onValueChange={setScale}
            min={1}
            max={10}
            step={1}
            showValue
          />
          <Slider
            label={t.errorLabel}
            defaultValue={80}
            showValue
            error={t.errorMessage}
          />
          <Slider label={t.disabledLabel} defaultValue={30} showValue disabled />
        </div>
        <Divider variant="dashed" label={t.variantsLabel} />
        <div className="g-stack">
          {variants.map((variant) => (
            <Slider
              key={variant}
              variant={variant}
              label={`variant="${variant}"`}
              defaultValue={50}
              showValue
            />
          ))}
        </div>
        <Divider variant="dashed" label={t.sizesLabel} />
        <div className="g-stack">
          {sizes.map((size) => (
            <Slider
              key={size}
              size={size}
              aria-label={t.sizeAriaLabel(size)}
              defaultValue={50}
            />
          ))}
        </div>
      </Demo>
      <Code>{{
        ko: `import { Slider } from 'linekit';

const [opacity, setOpacity] = useState(40);

<Slider
  label="불투명도"
  value={opacity}
  onValueChange={setOpacity}
  showValue
  formatValue={(value) => \`\${value}%\`}
/>
<Slider label="축척" variant="dashed" min={1} max={10} />`,
        en: `import { Slider } from 'linekit';

const [opacity, setOpacity] = useState(40);

<Slider
  label="Opacity"
  value={opacity}
  onValueChange={setOpacity}
  showValue
  formatValue={(value) => \`\${value}%\`}
/>
<Slider label="Scale" variant="dashed" min={1} max={10} />`,
      }}</Code>
      <PropsTable rows={t.props} note={t.note} />
    </Section>
  );
}
