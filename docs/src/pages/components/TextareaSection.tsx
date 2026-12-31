import { useState } from 'react';
import {
  Textarea,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function TextareaSection() {
  const [memo, setMemo] = useState('');
  return (
    <Section
      id="textarea"
      no="11"
      title="Textarea"
      en="Component"
      lead="Input과 같은 label·helperText·error 구성을 가진 여러 줄 입력입니다. autoResize를 켜면 내용에 맞춰 높이가 자라고 maxRows에서 멈춥니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Textarea
            label="검수 메모"
            placeholder="예: A축 치수 재확인 필요"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            helperText="입력값은 이 데모 안에서만 유지됩니다."
            rows={4}
          />
          <Textarea
            label="자동 높이 (autoResize)"
            placeholder="줄을 늘려 보세요"
            autoResize
            maxRows={6}
            rows={2}
          />
          <Textarea label="underline" variant="underline" placeholder="하단 직선만" rows={3} />
          <Textarea label="dashed" variant="dashed" placeholder="점선 박스" rows={3} />
          <Textarea
            label="오류 상태"
            defaultValue="너무 짧음"
            error="최소 20자 이상 입력하세요."
            rows={3}
          />
          <Textarea label="비활성" placeholder="disabled" disabled rows={3} />
        </div>
      </Demo>
      <Code>{`import { Textarea } from 'linekit';

<Textarea
  label="검수 메모"
  placeholder="예: A축 치수 재확인 필요"
  helperText="도면 번호를 포함해 입력하세요."
  rows={4}
/>
<Textarea label="설명" autoResize maxRows={6} />`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '글자·패딩 크기'],
          ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성. error 시 aria-invalid 자동'],
          ['rows', 'number', '4', '초기 표시 줄 수'],
          ['autoResize / maxRows', 'boolean / number', 'false / 10', '내용에 맞춰 높이 자동 조절, maxRows에서 스크롤'],
          ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
          ['...rest', 'TextareaHTMLAttributes', '—', '네이티브 textarea 속성 그대로'],
        ]}
      />
    </Section>
  );
}
