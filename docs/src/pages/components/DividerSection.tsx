import {
  Divider,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function DividerSection() {
  return (
    <Section
      id="divider"
      no="22"
      title="Divider"
      en="Component"
      lead="섹션을 나누는 선입니다. 인라인 라벨을 얹거나 세로 방향으로 쓸 수 있으며 role=&quot;separator&quot;를 노출합니다."
    >
      <Demo>
        <div className="g-stack">
          <Divider variant="default" spacing="none" />
          <Divider variant="dashed" spacing="none" label="SECTION 01" />
          <Divider variant="dotted" spacing="none" />
          <Divider variant="double" spacing="none" />
          <Divider variant="soft" spacing="none" />
          <div className="g-row" style={{ height: 56 }}>
            <span>왼쪽</span>
            <Divider orientation="vertical" spacing="sm" />
            <span>가운데</span>
            <Divider orientation="vertical" variant="dashed" spacing="sm" />
            <span>오른쪽</span>
          </div>
        </div>
      </Demo>
      <Code>{`import { Divider } from 'linekit';

<Divider variant="dashed" label="SECTION 01" />
<Divider orientation="vertical" spacing="sm" />`}</Code>
      <PropsTable
        rows={[
          ['orientation', "'horizontal' | 'vertical'", "'horizontal'", '방향'],
          ['variant', "'default' | 'dashed' | 'dotted' | 'double' | 'soft'", "'default'", '선의 종류'],
          ['spacing', "'none' | 'sm' | 'md' | 'lg'", "'md'", '선 주변 여백'],
          ['label', 'ReactNode', '—', '가로 구분선 인라인 라벨'],
        ]}
      />
    </Section>
  );
}
