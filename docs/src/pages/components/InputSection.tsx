import { useState } from 'react';
import {
  Divider,
  Input,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function InputSection() {
  const [value, setValue] = useState('');
  return (
    <Section
      id="input"
      no="08"
      title="Input"
      en="Component"
      lead="label·helperText·error를 내장한 텍스트 입력입니다. error는 role=&quot;alert&quot;와 aria-describedby로 자동 연결됩니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Input
            label="도면명"
            placeholder="예: A-101 평면도"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            helperText="입력값은 이 데모 안에서만 유지됩니다."
          />
          <Input label="치수 (MM)" placeholder="1,200.0" numeric rightSlot="MM" />
          <Input label="underline" variant="underline" placeholder="하단 직선만" />
          <Input label="dashed" variant="dashed" placeholder="점선 박스" leftSlot="◇" />
          <Input
            label="오류 상태"
            defaultValue="잘못된 값"
            error="허용 범위를 벗어났습니다."
          />
          <Input label="비활성" placeholder="disabled" disabled />
        </div>
        <Divider variant="dashed" label="SIZES" />
        <div className="g-row" style={{ alignItems: 'flex-end' }}>
          <Input size="sm" placeholder="sm" aria-label="sm 크기" />
          <Input size="md" placeholder="md" aria-label="md 크기" />
          <Input size="lg" placeholder="lg" aria-label="lg 크기" />
        </div>
      </Demo>
      <Code>{`import { Input } from 'linekit';

<Input
  label="도면명"
  placeholder="예: A-101 평면도"
  helperText="도면 번호를 포함해 입력하세요."
/>
<Input label="치수" numeric rightSlot="MM" />
<Input label="이메일" error="형식이 올바르지 않습니다." />`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", '박스 / 하단 직선 / 점선 박스'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
          ['label / helperText / error', 'ReactNode', '—', '라벨·도움말·오류. error 시 aria-invalid 자동'],
          ['leftSlot / rightSlot', 'ReactNode', '—', '입력 안쪽 좌우 슬롯 (장식용, aria-hidden)'],
          ['numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
          ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
          ['...rest', 'InputHTMLAttributes', '—', '네이티브 input 속성 그대로'],
        ]}
      />
    </Section>
  );
}
