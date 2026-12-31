import {
  Button,
  Tooltip,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  topContent: string;
  bottomContent: string;
  leftContent: string;
  rightContent: string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '호버와 키보드 포커스 모두에서 열리는 선 박스 툴팁입니다. Esc로 닫히고, 열려 있는 동안 트리거의 aria-describedby로 연결됩니다. 포털 없이 absolute로 배치됩니다.',
    topContent: '위쪽 툴팁입니다',
    bottomContent: '아래쪽 툴팁입니다',
    leftContent: '왼쪽 툴팁입니다',
    rightContent: '오른쪽 툴팁입니다',
    note: 'Tab으로 버튼에 포커스한 뒤 Esc를 눌러 보세요. 기본 delay는 300ms입니다.',
    props: [
      ['content', 'ReactNode', '—', '툴팁 본문 (role="tooltip")'],
      ['placement', "'top' | 'bottom' | 'left' | 'right'", "'top'", '표시 방향'],
      ['delay', 'number', '300', '호버·포커스 후 표시까지의 지연(ms)'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', '제어/비제어 열림 상태'],
      ['children', 'ReactElement', '—', '트리거. aria-describedby가 자동 연결됨'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A line-box tooltip that opens on both hover and keyboard focus. Esc closes it, and while open it is linked from the trigger via aria-describedby. It is positioned with absolute, no portal.',
    topContent: 'Tooltip on top',
    bottomContent: 'Tooltip below',
    leftContent: 'Tooltip on the left',
    rightContent: 'Tooltip on the right',
    note: 'Tab to a button, then try pressing Esc. The default delay is 300ms.',
    props: [
      ['content', 'ReactNode', '—', 'Tooltip body (role="tooltip")'],
      ['placement', "'top' | 'bottom' | 'left' | 'right'", "'top'", 'Placement direction'],
      ['delay', 'number', '300', 'Delay after hover/focus before showing (ms)'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', 'Controlled/uncontrolled open state'],
      ['children', 'ReactElement', '—', 'Trigger. aria-describedby is wired up automatically'],
    ],
  },
};

export function TooltipSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="tooltip"
      no="20"
      title="Tooltip"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row" style={{ padding: '2.5rem 3rem' }}>
            <Tooltip content={t.topContent} delay={0}>
              <Button variant="secondary">top</Button>
            </Tooltip>
            <Tooltip content={t.bottomContent} placement="bottom" delay={0}>
              <Button variant="secondary">bottom</Button>
            </Tooltip>
            <Tooltip content={t.leftContent} placement="left" delay={0}>
              <Button variant="secondary">left</Button>
            </Tooltip>
            <Tooltip content={t.rightContent} placement="right" delay={0}>
              <Button variant="secondary">right</Button>
            </Tooltip>
          </div>
          <p className="g-note">{t.note}</p>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Button, Tooltip } from 'linekit';

<Tooltip content="저장 (Ctrl+S)" placement="top" delay={300}>
  <Button>저장</Button>
</Tooltip>`,
        en: `import { Button, Tooltip } from 'linekit';

<Tooltip content="Save (Ctrl+S)" placement="top" delay={300}>
  <Button>Save</Button>
</Tooltip>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
