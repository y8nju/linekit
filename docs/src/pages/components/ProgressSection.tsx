import { useState } from 'react';
import {
  Button,
  Progress,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  uploadLabel: string;
  indeterminateLabel: string;
  ariaLabel: string;
  decrease: string;
  increase: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '진행률을 채움이 아닌 해칭(사선 패턴) 선으로 표시합니다. role="progressbar"와 aria-valuenow/min/max를 노출하고, value를 생략하거나 indeterminate이면 값 없이 움직이는 해칭으로 표시됩니다.',
    uploadLabel: '도면 업로드',
    indeterminateLabel: '처리 중',
    ariaLabel: '진행률',
    decrease: '-10',
    increase: '+10',
    props: [
      ['value', 'number | null', '—', '현재 값 (0–max로 클램프). 생략/null이면 indeterminate'],
      ['max', 'number', '100', '최대값. aria-valuemax'],
      ['indeterminate', 'boolean', 'false', 'value와 무관하게 indeterminate 강제'],
      ['label / showValue', 'ReactNode / boolean', '— / false', '위쪽 라벨과 퍼센트 표시. label이 progressbar 이름이 됨'],
      ['formatValue', '(percent, value, max) => string', '—', '표시 값과 aria-valuetext 포맷'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '트랙 높이'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", '트랙 프레임 선의 종류'],
      ['ariaLabel', 'string', "'진행률'", 'label이 없을 때 progressbar의 접근성 이름'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Progress drawn as hatching (diagonal line pattern), never a fill. Exposes role="progressbar" with aria-valuenow/min/max; omit value or set indeterminate for a moving hatch with no value.',
    uploadLabel: 'Uploading drawing',
    indeterminateLabel: 'Processing',
    ariaLabel: 'Progress',
    decrease: '-10',
    increase: '+10',
    props: [
      ['value', 'number | null', '—', 'Current value, clamped to 0–max. Omitted/null means indeterminate'],
      ['max', 'number', '100', 'Maximum value; aria-valuemax'],
      ['indeterminate', 'boolean', 'false', 'Force the indeterminate state regardless of value'],
      ['label / showValue', 'ReactNode / boolean', '— / false', 'Label above the track and percentage. The label names the progressbar'],
      ['formatValue', '(percent, value, max) => string', '—', 'Formats the displayed value and aria-valuetext'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Track height'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", 'Line style of the track frame'],
      ['ariaLabel', 'string', "'Progress'", 'Accessible name of the progressbar when no label is given'],
    ],
  },
};

export function ProgressSection() {
  const t = useStrings(STRINGS);
  const [value, setValue] = useState(40);
  const step = (delta: number) =>
    setValue((prev) => Math.min(100, Math.max(0, prev + delta)));
  return (
    <Section
      id="progress"
      no="26"
      title="Progress"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Progress value={value} label={t.uploadLabel} showValue ariaLabel={t.ariaLabel} />
          <div className="g-row">
            <Button variant="dashed" size="sm" onClick={() => step(-10)}>
              {t.decrease}
            </Button>
            <Button variant="dashed" size="sm" onClick={() => step(10)}>
              {t.increase}
            </Button>
          </div>
          <Progress value={value} variant="dashed" size="sm" ariaLabel={t.ariaLabel} />
          <Progress value={value} variant="double" size="lg" ariaLabel={t.ariaLabel} />
          <Progress indeterminate label={t.indeterminateLabel} ariaLabel={t.ariaLabel} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Progress } from 'linekit';

<Progress value={40} label="도면 업로드" showValue />
<Progress value={3} max={12} variant="dashed" size="sm" />
<Progress variant="double" size="lg" value={value} />
<Progress indeterminate label="처리 중" />`,
        en: `import { Progress } from 'linekit';

<Progress value={40} label="Drawing upload" showValue />
<Progress value={3} max={12} variant="dashed" size="sm" />
<Progress variant="double" size="lg" value={value} />
<Progress indeterminate label="Processing" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
