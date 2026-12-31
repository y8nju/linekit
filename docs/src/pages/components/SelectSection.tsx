import { useState } from 'react';
import {
  Select,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function SelectSection() {
  const [sheet, setSheet] = useState('');
  return (
    <Section
      id="select"
      no="09"
      title="Select"
      en="Component"
      lead="네이티브 select에 레드 선형 화살표를 입힌 컴포넌트입니다. options 배열과 그룹(optgroup)을 모두 지원합니다."
    >
      <Demo>
        <div className="g-grid-2">
          <Select
            label="도면 선택"
            placeholder="도면을 고르세요"
            value={sheet}
            onChange={(e) => setSheet(e.target.value)}
            options={[
              {
                label: '건축',
                options: [
                  { value: 'a101', label: 'A-101 평면도' },
                  { value: 'a201', label: 'A-201 입면도' },
                ],
              },
              {
                label: '구조',
                options: [
                  { value: 's101', label: 'S-101 기초도' },
                  { value: 's102', label: 'S-102 골조도', disabled: true },
                ],
              },
            ]}
            helperText={sheet ? `선택됨: ${sheet}` : '그룹 옵션 예시'}
          />
          <Select
            label="underline"
            variant="underline"
            placeholder="선택"
            options={[
              { value: '1', label: '옵션 1' },
              { value: '2', label: '옵션 2' },
            ]}
          />
          <Select
            label="오류 상태"
            error="필수 항목입니다."
            placeholder="선택"
            options={[{ value: '1', label: '옵션 1' }]}
          />
          <Select label="비활성" disabled placeholder="disabled" options={[]} />
        </div>
      </Demo>
      <Code>{`import { Select } from 'linekit';

<Select
  label="도면 선택"
  placeholder="도면을 고르세요"
  options={[
    { label: '건축', options: [{ value: 'a101', label: 'A-101 평면도' }] },
    { value: 'etc', label: '기타' },
  ]}
/>`}</Code>
      <PropsTable
        rows={[
          ['options', 'readonly (SelectOption | SelectOptionGroup)[]', '—', '옵션 배열. 그룹은 optgroup으로 렌더링. children 직접 전달도 가능'],
          ['placeholder', 'string', '—', 'value=""인 첫 옵션'],
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '크기'],
          ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성'],
        ]}
      />
    </Section>
  );
}
