import { useState } from 'react';
import {
  Button,
  Popover,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  title: string;
  body: string;
  controlledTrigger: string;
  controlledTitle: string;
  controlledBody: string;
  close: string;
  note: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '트리거를 눌러 여는 비모달 다이얼로그입니다. 포털 + fixed 배치로 뷰포트 경계에서 뒤집히고(flip) 안쪽으로 밀려나며(clamp), 스크롤·리사이즈를 따라갑니다. 열리면 패널 안 첫 포커서블로 포커스가 가고, Esc·바깥 클릭으로 닫으면 트리거로 돌아옵니다. Tab은 가두지 않습니다.',
    title: '도면 정보',
    body: 'A-101 평면도 · 축척 1:100 · 개정 3',
    controlledTrigger: '제어형 열기',
    controlledTitle: '제어형 패널',
    controlledBody: 'open 상태는 바깥에서 관리하고, 안쪽 버튼으로 닫을 수 있습니다.',
    close: '닫기',
    note: '뷰포트 가장자리에서 열어 보면 반대쪽으로 뒤집힙니다. align은 start/center/end로 교차축 정렬을 바꿉니다.',
    props: [
      ['content', 'ReactNode', '—', '패널 본문'],
      ['title', 'ReactNode', '—', '패널 제목. aria-labelledby로 연결됨'],
      ['placement', "'top' | 'bottom' | 'left' | 'right'", "'bottom'", '표시 방향. 공간이 부족하면 반대쪽으로 flip'],
      ['align', "'start' | 'center' | 'end'", "'center'", '교차축 정렬'],
      ['offset', 'number', '8', '트리거와 패널 사이 간격(px)'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', '제어/비제어 열림 상태'],
      ['closeOnOutsideClick / closeOnEscape', 'boolean', 'true', '바깥 클릭·Esc로 닫기'],
      ['children', 'ReactElement', '—', '트리거. aria-haspopup/expanded/controls 자동 연결'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A non-modal dialog opened from a trigger. It is portaled and fixed-positioned, flipping and clamping at viewport edges and following the trigger on scroll/resize. Opening moves focus to the first focusable element in the panel; Escape or an outside click closes it and returns focus to the trigger. Tab is not trapped.',
    title: 'Drawing info',
    body: 'A-101 floor plan · scale 1:100 · revision 3',
    controlledTrigger: 'Open controlled',
    controlledTitle: 'Controlled panel',
    controlledBody: 'The open state lives outside, and a button inside can close it.',
    close: 'Close',
    note: 'Open one near a viewport edge to see it flip to the opposite side. align changes cross-axis alignment: start/center/end.',
    props: [
      ['content', 'ReactNode', '—', 'Panel body'],
      ['title', 'ReactNode', '—', 'Panel heading, wired via aria-labelledby'],
      ['placement', "'top' | 'bottom' | 'left' | 'right'", "'bottom'", 'Placement direction; flips when space runs out'],
      ['align', "'start' | 'center' | 'end'", "'center'", 'Cross-axis alignment'],
      ['offset', 'number', '8', 'Gap between trigger and panel (px)'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', 'Controlled/uncontrolled open state'],
      ['closeOnOutsideClick / closeOnEscape', 'boolean', 'true', 'Close on outside click / Escape'],
      ['children', 'ReactElement', '—', 'Trigger. aria-haspopup/expanded/controls wired automatically'],
    ],
  },
};

export function PopoverSection() {
  const t = useStrings(STRINGS);
  const [controlledOpen, setControlledOpen] = useState(false);
  const placements = ['top', 'bottom', 'left', 'right'] as const;
  return (
    <Section
      id="popover"
      no="30"
      title="Popover"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row" style={{ padding: '2.5rem 3rem' }}>
            {placements.map((placement) => (
              <Popover
                key={placement}
                placement={placement}
                title={t.title}
                content={t.body}
              >
                <Button variant="secondary">{placement}</Button>
              </Popover>
            ))}
            <Popover
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              title={t.controlledTitle}
              content={
                <div className="g-stack">
                  <p>{t.controlledBody}</p>
                  <Button
                    variant="dashed"
                    size="sm"
                    onClick={() => setControlledOpen(false)}
                  >
                    {t.close}
                  </Button>
                </div>
              }
            >
              <Button>{t.controlledTrigger}</Button>
            </Popover>
          </div>
          <p className="g-note">{t.note}</p>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Button, Popover } from 'linekit';

<Popover
  placement="bottom"
  align="start"
  title="도면 정보"
  content="A-101 평면도 · 축척 1:100"
>
  <Button variant="secondary">정보</Button>
</Popover>`,
        en: `import { Button, Popover } from 'linekit';

<Popover
  placement="bottom"
  align="start"
  title="Drawing info"
  content="A-101 Floor plan · scale 1:100"
>
  <Button variant="secondary">Info</Button>
</Popover>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
