import { useState } from 'react';
import {
  Checkbox,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function CheckboxSection() {
  const [checked, setChecked] = useState(true);
  const [partial, setPartial] = useState(true);
  return (
    <Section
      id="checkbox"
      no="12"
      title="Checkbox"
      en="Component"
      lead="빈 사각 박스에 레드 체크 스트로크를 그립니다. Switch와 같은 onCheckedChange(checked) 콜백과 네이티브 onChange를 모두 지원합니다."
    >
      <Demo>
        <div className="g-stack">
          <Checkbox
            label="검수 완료"
            description="외곽 프레임 치수를 확인했습니다."
            checked={checked}
            onCheckedChange={setChecked}
          />
          <Checkbox
            label="부분 선택 (indeterminate)"
            checked={partial}
            indeterminate={partial}
            onCheckedChange={(next) => setPartial(next)}
          />
          <Checkbox label="작은 크기" size="sm" defaultChecked />
          <Checkbox label="비활성" disabled />
          <Checkbox label="비활성 + 선택됨" disabled defaultChecked />
        </div>
      </Demo>
      <Code>{`import { Checkbox } from 'linekit';

<Checkbox
  label="검수 완료"
  description="외곽 프레임 치수를 확인했습니다."
  checked={checked}
  onCheckedChange={setChecked}
/>
<Checkbox label="전체 선택" indeterminate />`}</Code>
      <PropsTable
        rows={[
          ['checked / defaultChecked', 'boolean', '—', '제어 / 비제어 선택 상태'],
          ['onCheckedChange', '(checked: boolean) => void', '—', 'Switch와 같은 콜백 형태. onChange도 함께 동작'],
          ['indeterminate', 'boolean', 'false', '부분 선택 표시 (가로 스트로크)'],
          ['label / description', 'ReactNode', '—', '라벨과 설명'],
          ['size', "'sm' | 'md'", "'md'", '크기'],
        ]}
      />
    </Section>
  );
}
