import { useState } from 'react';
import {
  Radio,
  RadioGroup,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function RadioGroupSection() {
  const [drawing, setDrawing] = useState('plan');
  const [scale, setScale] = useState('100');
  return (
    <Section
      id="radio-group"
      no="13"
      title="RadioGroup"
      en="Component"
      lead={
        <>
          네이티브 radio input 기반이라 폼 제출과 스크린리더가 그대로 동작합니다.
          방향키(<span className="g-kbd">↑</span>{' '}
          <span className="g-kbd">↓</span> <span className="g-kbd">Home</span>{' '}
          <span className="g-kbd">End</span>)로 이동하면 선택이 포커스를 따라갑니다.
        </>
      }
    >
      <Demo>
        <div className="g-grid-2">
          <RadioGroup
            label="도면 종류"
            value={drawing}
            onValueChange={setDrawing}
            helperText={`선택됨: ${drawing}`}
          >
            <Radio value="plan" label="평면도" description="A-101" />
            <Radio value="section" label="단면도" description="A-201" />
            <Radio value="detail" label="상세도" disabled description="준비 중" />
          </RadioGroup>
          <div className="g-stack">
            <RadioGroup
              label="축척 (horizontal)"
              orientation="horizontal"
              value={scale}
              onValueChange={setScale}
            >
              <Radio value="50" label="1/50" />
              <Radio value="100" label="1/100" />
              <Radio value="200" label="1/200" />
            </RadioGroup>
            <RadioGroup label="비활성 그룹" disabled defaultValue="a">
              <Radio value="a" label="선택됨" />
              <Radio value="b" label="미선택" />
            </RadioGroup>
          </div>
        </div>
      </Demo>
      <Code>{`import { Radio, RadioGroup } from 'linekit';

<RadioGroup label="도면 종류" value={drawing} onValueChange={setDrawing}>
  <Radio value="plan" label="평면도" description="A-101" />
  <Radio value="section" label="단면도" description="A-201" />
</RadioGroup>`}</Code>
      <PropsTable
        rows={[
          ['value / defaultValue', 'string', '—', '제어 / 비제어 선택값'],
          ['onValueChange', '(value: string) => void', '—', '선택 변경 콜백'],
          ['name', 'string', '자동 생성', '네이티브 input name (폼 제출용)'],
          ['orientation', "'vertical' | 'horizontal'", "'vertical'", '배치 방향'],
          ['label / helperText / error', 'ReactNode', '—', '그룹 라벨·도움말·오류 (radiogroup에 연결)'],
          ['disabled / size', "boolean / 'sm' | 'md'", "false / 'md'", '그룹 전체 비활성 / 크기'],
          ['Radio: value / label / description', 'string / ReactNode', '—', '개별 항목. disabled·size 개별 지정 가능'],
        ]}
      />
    </Section>
  );
}
