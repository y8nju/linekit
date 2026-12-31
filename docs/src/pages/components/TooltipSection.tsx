import {
  Button,
  Tooltip,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function TooltipSection() {
  return (
    <Section
      id="tooltip"
      no="19"
      title="Tooltip"
      en="Component"
      lead="호버와 키보드 포커스 모두에서 열리는 선 박스 툴팁입니다. Esc로 닫히고, 열려 있는 동안 트리거의 aria-describedby로 연결됩니다. 포털 없이 absolute로 배치됩니다."
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row" style={{ padding: '2.5rem 3rem' }}>
            <Tooltip content="위쪽 툴팁입니다" delay={0}>
              <Button variant="secondary">top</Button>
            </Tooltip>
            <Tooltip content="아래쪽 툴팁입니다" placement="bottom" delay={0}>
              <Button variant="secondary">bottom</Button>
            </Tooltip>
            <Tooltip content="왼쪽 툴팁입니다" placement="left" delay={0}>
              <Button variant="secondary">left</Button>
            </Tooltip>
            <Tooltip content="오른쪽 툴팁입니다" placement="right" delay={0}>
              <Button variant="secondary">right</Button>
            </Tooltip>
          </div>
          <p className="g-note">Tab으로 버튼에 포커스한 뒤 Esc를 눌러 보세요. 기본 delay는 300ms입니다.</p>
        </div>
      </Demo>
      <Code>{`import { Button, Tooltip } from 'linekit';

<Tooltip content="저장 (Ctrl+S)" placement="top" delay={300}>
  <Button>저장</Button>
</Tooltip>`}</Code>
      <PropsTable
        rows={[
          ['content', 'ReactNode', '—', '툴팁 본문 (role="tooltip")'],
          ['placement', "'top' | 'bottom' | 'left' | 'right'", "'top'", '표시 방향'],
          ['delay', 'number', '300', '호버·포커스 후 표시까지의 지연(ms)'],
          ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', '제어/비제어 열림 상태'],
          ['children', 'ReactElement', '—', '트리거. aria-describedby가 자동 연결됨'],
        ]}
      />
    </Section>
  );
}
