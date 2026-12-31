import { useState } from 'react';
import {
  Button,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function ButtonSection() {
  const [loading, setLoading] = useState(false);
  return (
    <Section
      id="button"
      no="05"
      title="Button"
      en="Component"
      lead="채움 없이 선의 굵기와 종류만으로 위계를 표현합니다. primary는 2px 직선, ghost는 무테에서 호버 시 점선이 나타납니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Button variant="primary">primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button variant="dashed">dashed</Button>
            <Button variant="double">double</Button>
            <Button variant="ghost">ghost</Button>
          </div>
          <div className="g-row">
            <Button size="sm">sm</Button>
            <Button size="md">md</Button>
            <Button size="lg">lg</Button>
            <Button size="icon" aria-label="추가">+</Button>
            <Button disabled>disabled</Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true);
                window.setTimeout(() => setLoading(false), 1600);
              }}
            >
              {loading ? '처리 중' : 'loading 데모'}
            </Button>
          </div>
          <Button variant="dashed" fullWidth>
            fullWidth
          </Button>
        </div>
      </Demo>
      <Code>{`import { Button } from 'linekit';

<Button variant="primary">저장</Button>
<Button variant="dashed" size="sm">임시 저장</Button>
<Button loading>처리 중</Button>
<Button variant="ghost" fullWidth>전체 너비</Button>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'primary' | 'secondary' | 'dashed' | 'double' | 'ghost'", "'primary'", '선의 종류·굵기로 표현하는 위계'],
          ['size', "'sm' | 'md' | 'lg' | 'icon'", "'md'", '크기. icon은 정사각형'],
          ['fullWidth', 'boolean', 'false', '부모 너비를 가득 채움'],
          ['loading', 'boolean', 'false', '사각 라인 스피너 표시 + 비활성 + aria-busy'],
          ['...rest', 'ButtonHTMLAttributes', '—', 'type 기본값은 "button"'],
        ]}
      />
    </Section>
  );
}
