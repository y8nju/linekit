import {
  Accordion,
  AccordionItem,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  items: Array<{ value: string; title: string; body: string }>;
  disabledTitle: string;
  disabledBody: string;
  multipleLead: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '선 프레임으로 쌓은 접이식 섹션입니다. 헤더는 네이티브 버튼이고 ArrowUp/ArrowDown/Home/End로 헤더 사이를 이동합니다. single은 하나만 열리며 collapsible이면 다시 눌러 닫을 수 있고, multiple은 각각 독립적으로 토글됩니다.',
    items: [
      { value: 'drawing', title: '도면 정보', body: '축척 1:100, 북쪽 방향과 그리드 기준선이 표시됩니다.' },
      { value: 'material', title: '재료 명세', body: '구조재와 마감재의 규격, 수량이 선 표로 정리됩니다.' },
      { value: 'schedule', title: '공정 일정', body: '단계별 시작·종료일과 담당자가 기록됩니다.' },
    ],
    disabledTitle: '잠긴 섹션 (disabled)',
    disabledBody: '비활성 항목은 열 수 없고 키보드 이동에서도 건너뜁니다.',
    multipleLead: 'variant="dashed" + type="multiple"',
    props: [
      ['type', "'single' | 'multiple'", "'single'", '하나만 열림 / 여러 개 동시 열림'],
      ['value / defaultValue', 'string (multiple이면 string[])', '—', '열린 항목. single에서 빈 문자열은 모두 닫힘'],
      ['onValueChange', '(value) => void', '—', '열린 항목 변경 콜백 (타입에 따라 string | string[])'],
      ['collapsible', 'boolean', 'false', 'single에서 열린 항목을 다시 눌러 닫기 허용'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", '항목 프레임 선의 종류'],
      ['disabled', 'boolean', 'false', '전체 항목 비활성'],
      ['AccordionItem: value / title', 'string / ReactNode', '—', '항목 식별자와 헤더 내용'],
      ['AccordionItem: disabled / headingLevel', 'boolean / 2–6', 'false / 3', '항목 비활성, 헤더를 감싸는 heading 레벨'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Collapsible sections stacked in line frames. Headers are native buttons; ArrowUp/ArrowDown/Home/End move between them. single keeps one item open (collapsible lets it close again), multiple toggles each item independently.',
    items: [
      { value: 'drawing', title: 'Drawing info', body: 'Scale 1:100, with north direction and grid datum lines.' },
      { value: 'material', title: 'Material spec', body: 'Structural and finish materials, sizes and quantities in a line table.' },
      { value: 'schedule', title: 'Schedule', body: 'Start/end dates and owners for each phase.' },
    ],
    disabledTitle: 'Locked section (disabled)',
    disabledBody: 'A disabled item cannot open and is skipped by keyboard navigation.',
    multipleLead: 'variant="dashed" + type="multiple"',
    props: [
      ['type', "'single' | 'multiple'", "'single'", 'One open at a time / many open at once'],
      ['value / defaultValue', 'string (string[] for multiple)', '—', 'Open item(s). Empty string means all closed in single'],
      ['onValueChange', '(value) => void', '—', 'Callback with the open value (string | string[] by type)'],
      ['collapsible', 'boolean', 'false', 'In single, allow closing the open item by clicking it again'],
      ['variant', "'default' | 'dashed' | 'double'", "'default'", 'Line style of the item frames'],
      ['disabled', 'boolean', 'false', 'Disable every item'],
      ['AccordionItem: value / title', 'string / ReactNode', '—', 'Item identity and header content'],
      ['AccordionItem: disabled / headingLevel', 'boolean / 2–6', 'false / 3', 'Disable the item; heading level wrapping the header'],
    ],
  },
};

export function AccordionSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="accordion"
      no="24"
      title="Accordion"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Accordion type="single" collapsible defaultValue="drawing">
            {t.items.map((item) => (
              <AccordionItem key={item.value} value={item.value} title={item.title}>
                {item.body}
              </AccordionItem>
            ))}
            <AccordionItem value="locked" title={t.disabledTitle} disabled>
              {t.disabledBody}
            </AccordionItem>
          </Accordion>
          <p className="g-note">{t.multipleLead}</p>
          <Accordion type="multiple" variant="dashed" defaultValue={['drawing', 'schedule']}>
            {t.items.map((item) => (
              <AccordionItem key={item.value} value={item.value} title={item.title}>
                {item.body}
              </AccordionItem>
            ))}
          </Accordion>
          <Accordion type="single" variant="double" defaultValue="material">
            {t.items.map((item) => (
              <AccordionItem key={item.value} value={item.value} title={item.title}>
                {item.body}
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Accordion, AccordionItem } from 'linekit';

<Accordion type="single" collapsible defaultValue="drawing">
  <AccordionItem value="drawing" title="도면 정보">
    축척 1:100, 북쪽 방향과 그리드 기준선이 표시됩니다.
  </AccordionItem>
  <AccordionItem value="material" title="재료 명세" disabled>
    구조재와 마감재의 규격이 정리됩니다.
  </AccordionItem>
</Accordion>

<Accordion type="multiple" variant="dashed" value={open} onValueChange={setOpen}>
  ...
</Accordion>`,
        en: `import { Accordion, AccordionItem } from 'linekit';

<Accordion type="single" collapsible defaultValue="drawing">
  <AccordionItem value="drawing" title="Drawing info">
    Scale 1:100, with the north direction and grid baselines shown.
  </AccordionItem>
  <AccordionItem value="material" title="Material schedule" disabled>
    Structural and finish material specs are listed here.
  </AccordionItem>
</Accordion>

<Accordion type="multiple" variant="dashed" value={open} onValueChange={setOpen}>
  ...
</Accordion>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
