import { useState } from 'react';
import {
  Divider,
  Segmented,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  sizesLabel: string;
  lead: string;
  viewLabel: string;
  viewOptions: { plan: string; section: string; detail: string };
  periodLabel: string;
  periodOptions: { day: string; week: string; month: string };
  blockLabel: string;
  blockOptions: { list: string; grid: string; table: string };
  disabledLabel: string;
  sizeAriaLabel: (size: string) => string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    sizesLabel: '크기',
    lead: '단일 선택 세그먼트 컨트롤입니다. role="radiogroup"/"radio" 패턴으로 roving tabindex와 방향키 이동·선택(비활성 건너뜀, Home/End)을 지원합니다. 선택 표시는 채움이 아니라 선입니다: joined는 공유 테두리 안 이중선 프레임, inset은 트랙 안 칩 프레임으로 표시됩니다.',
    viewLabel: '보기 방식',
    viewOptions: { plan: '평면도', section: '단면도', detail: '상세도' },
    periodLabel: '기간',
    periodOptions: { day: '일간', week: '주간', month: '월간' },
    blockLabel: '전체 너비 (block)',
    blockOptions: { list: '목록', grid: '격자', table: '표' },
    disabledLabel: '비활성',
    sizeAriaLabel: (size) => `${size} 크기`,
    note: 'variant는 선택 표시 방식입니다: joined(기본)는 공유 테두리 + 이중선 프레임, inset은 트랙 + 칩 프레임입니다.',
    props: [
      ['options', 'Array<{ label, value, disabled?, icon?, ariaLabel? } | string>', '필수', '선택지. 문자열은 { label, value } 축약형'],
      ['value / defaultValue / onValueChange', 'string', '— / 첫 활성 옵션', '제어/비제어 값'],
      ['variant', "'joined' | 'inset'", "'joined'", '공유 테두리+이중선 / 트랙+칩 프레임'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
      ['block', 'boolean', 'false', '컨테이너 전체 너비, 세그먼트 균등 분할'],
      ['disabled', 'boolean', 'false', '전체 비활성 (옵션별 disabled도 가능)'],
      ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. label이 radiogroup 이름이 됨'],
      ['ariaLabel', 'string', '—', 'label이 없을 때 radiogroup의 접근성 이름'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    sizesLabel: 'Sizes',
    lead: 'A single-choice segmented control on the radiogroup/radio pattern, with roving tabindex and arrow-key move-and-select (skipping disabled options, Home/End jump to the ends). Selection is line work, never a fill: joined draws a double-line frame inside the shared border, inset draws a chip frame inside the track.',
    viewLabel: 'View mode',
    viewOptions: { plan: 'Plan', section: 'Section', detail: 'Detail' },
    periodLabel: 'Period',
    periodOptions: { day: 'Day', week: 'Week', month: 'Month' },
    blockLabel: 'Full width (block)',
    blockOptions: { list: 'List', grid: 'Grid', table: 'Table' },
    disabledLabel: 'Disabled',
    sizeAriaLabel: (size) => `${size} size`,
    note: 'variant picks the selection mark: joined (default) is a shared border with a double-line frame; inset is a track with a chip frame.',
    props: [
      ['options', 'Array<{ label, value, disabled?, icon?, ariaLabel? } | string>', 'required', 'Choices; a string is shorthand for { label, value }'],
      ['value / defaultValue / onValueChange', 'string', '— / first enabled', 'Controlled/uncontrolled value'],
      ['variant', "'joined' | 'inset'", "'joined'", 'Shared border + double frame / track + chip frame'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Size'],
      ['block', 'boolean', 'false', 'Full container width, segments share it equally'],
      ['disabled', 'boolean', 'false', 'Disable the whole control (per-option disabled also works)'],
      ['label / helperText / error', 'ReactNode', '—', 'Label, helper text, and error. The label names the radiogroup'],
      ['ariaLabel', 'string', '—', 'Accessible name of the radiogroup when no label is given'],
    ],
  },
};

export function SegmentedSection() {
  const t = useStrings(STRINGS);
  const [view, setView] = useState('plan');
  const [period, setPeriod] = useState('week');
  const sizes = ['sm', 'md', 'lg'] as const;
  const viewOptions = [
    { label: t.viewOptions.plan, value: 'plan' },
    { label: t.viewOptions.section, value: 'section' },
    { label: t.viewOptions.detail, value: 'detail', disabled: true },
  ];
  return (
    <Section
      id="segmented"
      no="37"
      title="Segmented"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Segmented
            label={t.viewLabel}
            options={viewOptions}
            value={view}
            onValueChange={setView}
          />
          <Segmented
            label={`${t.periodLabel} (inset)`}
            variant="inset"
            options={[
              { label: t.periodOptions.day, value: 'day' },
              { label: t.periodOptions.week, value: 'week' },
              { label: t.periodOptions.month, value: 'month' },
            ]}
            value={period}
            onValueChange={setPeriod}
          />
          <Segmented
            label={t.blockLabel}
            block
            options={[
              { label: t.blockOptions.list, value: 'list' },
              { label: t.blockOptions.grid, value: 'grid' },
              { label: t.blockOptions.table, value: 'table' },
            ]}
            defaultValue="grid"
          />
          <Segmented
            label={t.disabledLabel}
            options={viewOptions}
            defaultValue="plan"
            disabled
          />
        </div>
        <Divider variant="dashed" label={t.sizesLabel} />
        <div className="g-stack">
          {sizes.map((size) => (
            <Segmented
              key={size}
              size={size}
              ariaLabel={t.sizeAriaLabel(size)}
              options={viewOptions}
              defaultValue="plan"
            />
          ))}
          {sizes.map((size) => (
            <Segmented
              key={`inset-${size}`}
              size={size}
              variant="inset"
              ariaLabel={`${t.sizeAriaLabel(size)} (inset)`}
              options={viewOptions}
              defaultValue="section"
            />
          ))}
        </div>
      </Demo>
      <Code>{{
        ko: `import { Segmented } from 'linekit';

const [view, setView] = useState('plan');

<Segmented
  label="보기 방식"
  value={view}
  onValueChange={setView}
  options={[
    { label: '평면도', value: 'plan' },
    { label: '단면도', value: 'section' },
    { label: '상세도', value: 'detail', disabled: true },
  ]}
/>
<Segmented variant="inset" options={['일간', '주간', '월간']} />
<Segmented block options={['목록', '격자', '표']} />`,
        en: `import { Segmented } from 'linekit';

const [view, setView] = useState('plan');

<Segmented
  label="View mode"
  value={view}
  onValueChange={setView}
  options={[
    { label: 'Plan', value: 'plan' },
    { label: 'Section', value: 'section' },
    { label: 'Detail', value: 'detail', disabled: true },
  ]}
/>
<Segmented variant="inset" options={['Day', 'Week', 'Month']} />
<Segmented block options={['List', 'Grid', 'Table']} />`,
      }}</Code>
      <PropsTable rows={t.props} note={t.note} />
    </Section>
  );
}
