import { useState } from 'react';
import {
  Switch,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function SwitchSection() {
  const [grid, setGrid] = useState(true);
  return (
    <Section
      id="switch"
      no="13"
      title="Switch"
      en="Component"
      lead="점선/직선 사각 트랙 안에서 빈 사각 썸이 이동합니다. role=&quot;switch&quot;와 aria-checked를 노출하는 버튼 기반 컴포넌트입니다."
    >
      <Demo>
        <div className="g-stack">
          <Switch
            label="세로 그리드 선 표시"
            description={grid ? '켜짐' : '꺼짐'}
            checked={grid}
            onCheckedChange={setGrid}
          />
          <Switch label="작은 크기" size="sm" defaultChecked />
          <Switch label="비활성" disabled />
          <Switch label="비활성 + 켜짐" disabled defaultChecked />
        </div>
      </Demo>
      <Code>{`import { Switch } from 'linekit';

<Switch
  label="세로 그리드 선 표시"
  checked={gridOn}
  onCheckedChange={setGridOn}
/>`}</Code>
      <PropsTable
        rows={[
          ['checked / defaultChecked', 'boolean', 'false', '제어 / 비제어 상태'],
          ['onCheckedChange', '(checked: boolean) => void', '—', '토글 콜백'],
          ['label / description', 'ReactNode', '—', '라벨과 설명 (aria-labelledby/describedby 연결)'],
          ['size', "'sm' | 'md'", "'md'", '크기'],
        ]}
      />
    </Section>
  );
}
