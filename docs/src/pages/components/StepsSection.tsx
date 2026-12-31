import { useState } from 'react';
import { Button, Steps, type StepItem } from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  ariaLabel: string;
  prev: string;
  next: string;
  orderSteps: StepItem[];
  reviewSteps: StepItem[];
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '순서 있는 진행 단계를 각진 사각 마커로 표시합니다. 완료는 체크 스트로크, 현재 단계는 굵은 선과 이중 밑줄(aria-current="step"), 대기는 점선 마커, 오류는 × 스트로크이며, 연결선은 완료 뒤 실선·그 외 점선입니다. onChange를 주면 각 단계가 버튼이 됩니다.',
    ariaLabel: '주문 단계',
    prev: '이전',
    next: '다음',
    orderSteps: [
      { title: '장바구니', description: '담은 상품 확인' },
      { title: '배송 정보', description: '주소와 연락처' },
      { title: '결제', description: '결제 수단 선택' },
      { title: '완료', description: '주문 확인' },
    ],
    reviewSteps: [
      { title: '도면 접수', description: '파일 업로드 완료' },
      { title: '구조 검토', description: '하중 계산 확인 중' },
      { title: '승인', description: '최종 서명 대기' },
    ],
    props: [
      ['items', 'StepItem[]', '필수', '{ title, description?, icon?, status?, disabled?, key? } 배열'],
      ['current', 'number', '0', '현재 단계 인덱스. 앞은 finish, 뒤는 wait로 자동 판정'],
      ['status', "'finish' | 'process' | 'wait' | 'error'", "'process'", '현재 단계의 상태 (예: 검증 실패 시 error)'],
      ['items[].status', "'finish' | 'process' | 'wait' | 'error'", '자동', '단계별 상태 강제 지정. current보다 우선'],
      ['items[].icon', 'ReactNode', '—', '마커 안 글리프(번호·체크·×) 대체. 장식용'],
      ['orientation', "'horizontal' | 'vertical'", "'horizontal'", '단계 배치 방향'],
      ['size', "'sm' | 'md'", "'md'", '마커와 제목 크기'],
      ['variant', "'default' | 'boxed'", "'default'", 'default는 연결선, boxed는 상태별 선 종류의 각진 프레임'],
      ['onChange', '(current: number) => void', '—', '주면 각 단계가 버튼이 되고 클릭한 인덱스를 보고. disabled 단계는 선택 불가'],
      ['ariaLabel', 'string', "'단계'", '목록의 접근성 이름'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Ordered progress as sharp square markers: a check stroke when finished, a strong border with a double underline for the current step (aria-current="step"), a dashed marker while waiting, and a cross stroke on error. The connector is solid after a finished step and dashed otherwise. Pass onChange to make each step a button.',
    ariaLabel: 'Checkout steps',
    prev: 'Previous',
    next: 'Next',
    orderSteps: [
      { title: 'Cart', description: 'Review items' },
      { title: 'Shipping', description: 'Address and contact' },
      { title: 'Payment', description: 'Choose a method' },
      { title: 'Done', description: 'Order confirmed' },
    ],
    reviewSteps: [
      { title: 'Drawing received', description: 'Upload complete' },
      { title: 'Structural review', description: 'Checking load calculations' },
      { title: 'Approval', description: 'Awaiting final signature' },
    ],
    props: [
      ['items', 'StepItem[]', 'required', 'Array of { title, description?, icon?, status?, disabled?, key? }'],
      ['current', 'number', '0', 'Index of the current step; earlier steps finish, later steps wait'],
      ['status', "'finish' | 'process' | 'wait' | 'error'", "'process'", 'Status of the current step (e.g. error after failed validation)'],
      ['items[].status', "'finish' | 'process' | 'wait' | 'error'", 'auto', 'Per-step status override; wins over current'],
      ['items[].icon', 'ReactNode', '—', 'Replaces the marker glyph (number / check / cross). Decorative'],
      ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Layout direction of the steps'],
      ['size', "'sm' | 'md'", "'md'", 'Marker and title size'],
      ['variant', "'default' | 'boxed'", "'default'", 'Default connects markers with a line; boxed frames each step by status line style'],
      ['onChange', '(current: number) => void', '—', 'Makes each step a button and reports the clicked index; disabled steps cannot be selected'],
      ['ariaLabel', 'string', "'Steps'", 'Accessible name of the list'],
    ],
  },
};

export function StepsSection() {
  const t = useStrings(STRINGS);
  const [current, setCurrent] = useState(1);
  return (
    <Section id="steps" no="39" title="Steps" en={t.subtitle} lead={t.lead}>
      <Demo>
        <div className="g-stack">
          <Steps
            items={t.orderSteps}
            current={current}
            onChange={setCurrent}
            ariaLabel={t.ariaLabel}
          />
          <div className="g-row">
            <Button
              variant="dashed"
              size="sm"
              disabled={current === 0}
              onClick={() => setCurrent((prev) => Math.max(0, prev - 1))}
            >
              {t.prev}
            </Button>
            <Button
              variant="dashed"
              size="sm"
              disabled={current === t.orderSteps.length - 1}
              onClick={() =>
                setCurrent((prev) => Math.min(t.orderSteps.length - 1, prev + 1))
              }
            >
              {t.next}
            </Button>
          </div>
          <Steps items={t.reviewSteps} current={1} orientation="vertical" size="sm" ariaLabel={t.ariaLabel} />
          <Steps items={t.orderSteps} current={2} variant="boxed" ariaLabel={t.ariaLabel} />
          <Steps items={t.reviewSteps} current={1} status="error" ariaLabel={t.ariaLabel} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Steps } from 'linekit';

const items = [
  { title: '장바구니', description: '담은 상품 확인' },
  { title: '배송 정보', description: '주소와 연락처' },
  { title: '결제', description: '결제 수단 선택' },
  { title: '완료', description: '주문 확인' },
];

<Steps items={items} current={current} onChange={setCurrent} />
<Steps items={items} current={1} orientation="vertical" size="sm" />
<Steps items={items} current={2} variant="boxed" />
<Steps items={items} current={1} status="error" />`,
        en: `import { Steps } from 'linekit';

const items = [
  { title: 'Cart', description: 'Review selected items' },
  { title: 'Shipping', description: 'Address and contact details' },
  { title: 'Payment', description: 'Choose a payment method' },
  { title: 'Done', description: 'Confirm the order' },
];

<Steps items={items} current={current} onChange={setCurrent} />
<Steps items={items} current={1} orientation="vertical" size="sm" />
<Steps items={items} current={2} variant="boxed" />
<Steps items={items} current={1} status="error" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
