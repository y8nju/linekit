import { useState } from 'react';
import {
  Switch,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  gridLabel: string;
  on: string;
  off: string;
  smallLabel: string;
  disabledLabel: string;
  disabledOnLabel: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '점선/직선 사각 트랙 안에서 빈 사각 썸이 이동합니다. role="switch"와 aria-checked를 노출하는 버튼 기반 컴포넌트입니다.',
    gridLabel: '세로 그리드 선 표시',
    on: '켜짐',
    off: '꺼짐',
    smallLabel: '작은 크기',
    disabledLabel: '비활성',
    disabledOnLabel: '비활성 + 켜짐',
    rows: [
      ['checked / defaultChecked', 'boolean', 'false', '제어 / 비제어 상태'],
      ['onCheckedChange', '(checked: boolean) => void', '—', '토글 콜백'],
      ['label / description', 'ReactNode', '—', '라벨과 설명 (aria-labelledby/describedby 연결)'],
      ['size', "'sm' | 'md'", "'md'", '크기'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'An empty square thumb moves inside a dashed or solid square track. A button-based component that exposes role="switch" and aria-checked.',
    gridLabel: 'Show vertical grid lines',
    on: 'On',
    off: 'Off',
    smallLabel: 'Small size',
    disabledLabel: 'Disabled',
    disabledOnLabel: 'Disabled + on',
    rows: [
      ['checked / defaultChecked', 'boolean', 'false', 'Controlled / uncontrolled state'],
      ['onCheckedChange', '(checked: boolean) => void', '—', 'Toggle callback'],
      ['label / description', 'ReactNode', '—', 'Label and description (wired with aria-labelledby/describedby)'],
      ['size', "'sm' | 'md'", "'md'", 'Size'],
    ],
  },
};

export function SwitchSection() {
  const t = useStrings(STRINGS);
  const [grid, setGrid] = useState(true);
  return (
    <Section
      id="switch"
      no="13"
      title="Switch"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Switch
            label={t.gridLabel}
            description={grid ? t.on : t.off}
            checked={grid}
            onCheckedChange={setGrid}
          />
          <Switch label={t.smallLabel} size="sm" defaultChecked />
          <Switch label={t.disabledLabel} disabled />
          <Switch label={t.disabledOnLabel} disabled defaultChecked />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Switch } from 'linekit';

<Switch
  label="세로 그리드 선 표시"
  checked={gridOn}
  onCheckedChange={setGridOn}
/>`,
        en: `import { Switch } from 'linekit';

<Switch
  label="Show vertical grid lines"
  checked={gridOn}
  onCheckedChange={setGridOn}
/>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
