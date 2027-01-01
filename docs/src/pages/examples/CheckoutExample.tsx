import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Radio,
  RadioGroup,
  Select,
  Steps,
  Timeline,
  useToast,
} from 'linekit';
import { useLanguage, useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

const ITEMS = [
  { id: 'pen', price: 9800, qty: 2 },
  { id: 'notebook', price: 12000, qty: 1 },
  { id: 'ruler', price: 6500, qty: 1 },
];
const SHIPPING = 3000;

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  appTitle: string;
  appSub: string;
  steps: { title: string; description: string }[];
  shippingTitle: string;
  recipient: string;
  recipientPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  address: string;
  addressPlaceholder: string;
  request: string;
  requestOptions: { value: string; label: string }[];
  paymentTitle: string;
  paymentMethods: { label: string; desc: string }[];
  agree: string;
  summaryTitle: string;
  itemNames: Record<string, string>;
  subtotal: string;
  shippingFee: string;
  total: string;
  prev: string;
  next: string;
  pay: string;
  doneTitle: string;
  doneBody: string;
  doneButton: string;
  timelineTitle: string;
  timeline: { title: string; description: string; time: string }[];
  paidTitle: string;
  paidMessage: string;
  currency: string;
}> = {
  ko: {
    title: '주문·결제',
    en: 'Checkout',
    lead: 'Steps로 단계를 오가는 결제 화면입니다. 다음 버튼으로 배송·결제·완료 단계를 이동해 보세요.',
    appTitle: '주문서',
    appSub: '제도 문구점 · 주문번호 #10482',
    steps: [
      { title: '배송 정보', description: '받는 분과 주소' },
      { title: '결제 수단', description: '카드 또는 계좌' },
      { title: '주문 완료', description: '배송 추적' },
    ],
    shippingTitle: '배송 정보',
    recipient: '받는 분',
    recipientPlaceholder: '아루',
    phone: '연락처',
    phonePlaceholder: '010-0000-0000',
    address: '주소',
    addressPlaceholder: '서울특별시 중구 세종대로 110',
    request: '배송 요청사항',
    requestOptions: [
      { value: 'door', label: '문 앞에 놓아주세요' },
      { value: 'guard', label: '경비실에 맡겨주세요' },
      { value: 'call', label: '도착 전에 연락 주세요' },
    ],
    paymentTitle: '결제 수단',
    paymentMethods: [
      { label: '신용카드', desc: '모든 카드사 · 할부 가능' },
      { label: '계좌이체', desc: '실시간 출금 · 수수료 없음' },
      { label: '간편결제', desc: '등록된 결제 수단으로 바로 결제' },
    ],
    agree: '구매 조건과 개인정보 제공에 동의합니다',
    summaryTitle: '주문 상품',
    itemNames: {
      pen: '각진 제도펜',
      notebook: '점선 노트',
      ruler: '이중선 자 30cm',
    },
    subtotal: '상품 금액',
    shippingFee: '배송비',
    total: '총 결제 금액',
    prev: '이전',
    next: '다음',
    pay: '결제하기',
    doneTitle: '주문이 완료되었습니다',
    doneBody: '주문번호 #10482 · 내일 출고 예정입니다. 배송이 시작되면 알림을 보내드립니다.',
    doneButton: '쇼핑 계속하기',
    timelineTitle: '배송 현황',
    timeline: [
      { title: '주문 접수', description: '결제가 확인되었습니다', time: '01.02 09:14' },
      { title: '상품 준비 중', description: '포장 작업이 진행 중입니다', time: '01.02 11:40' },
      { title: '배송 출발', description: '출고 후 송장번호가 발급됩니다', time: '예정' },
      { title: '배송 완료', description: '문 앞 배송', time: '예정' },
    ],
    paidTitle: '결제 완료',
    paidMessage: '주문이 접수되었습니다.',
    currency: '원',
  },
  en: {
    title: 'Checkout',
    en: '주문·결제',
    lead: 'A checkout flow moving through Steps. Use the next button to walk shipping, payment, and completion.',
    appTitle: 'Checkout',
    appSub: 'Drafting Supply Co. · Order #10482',
    steps: [
      { title: 'Shipping', description: 'Recipient and address' },
      { title: 'Payment', description: 'Card or bank transfer' },
      { title: 'Complete', description: 'Track delivery' },
    ],
    shippingTitle: 'Shipping details',
    recipient: 'Recipient',
    recipientPlaceholder: 'aru',
    phone: 'Phone',
    phonePlaceholder: '010-0000-0000',
    address: 'Address',
    addressPlaceholder: '110 Sejong-daero, Jung-gu, Seoul',
    request: 'Delivery note',
    requestOptions: [
      { value: 'door', label: 'Leave at the door' },
      { value: 'guard', label: 'Leave with the concierge' },
      { value: 'call', label: 'Call before arriving' },
    ],
    paymentTitle: 'Payment method',
    paymentMethods: [
      { label: 'Credit card', desc: 'All issuers · installments available' },
      { label: 'Bank transfer', desc: 'Real-time debit · no fee' },
      { label: 'Express pay', desc: 'Pay with a saved method' },
    ],
    agree: 'I agree to the purchase terms and privacy notice',
    summaryTitle: 'Order summary',
    itemNames: {
      pen: 'Sharp drafting pen',
      notebook: 'Dashed notebook',
      ruler: 'Double-line ruler 30cm',
    },
    subtotal: 'Subtotal',
    shippingFee: 'Shipping',
    total: 'Total',
    prev: 'Back',
    next: 'Next',
    pay: 'Pay now',
    doneTitle: 'Order complete',
    doneBody: 'Order #10482 · ships tomorrow. We will notify you when it leaves.',
    doneButton: 'Continue shopping',
    timelineTitle: 'Delivery status',
    timeline: [
      { title: 'Order received', description: 'Payment confirmed', time: 'Jan 2, 09:14' },
      { title: 'Preparing', description: 'Packing in progress', time: 'Jan 2, 11:40' },
      { title: 'Shipped', description: 'Tracking number issued on dispatch', time: 'Upcoming' },
      { title: 'Delivered', description: 'Left at the door', time: 'Upcoming' },
    ],
    paidTitle: 'Payment complete',
    paidMessage: 'Your order has been placed.',
    currency: ' KRW',
  },
};

export function CheckoutExample() {
  const t = useStrings(STRINGS);
  const { lang } = useLanguage();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const locale = lang === 'ko' ? 'ko-KR' : 'en-US';
  const subtotal = ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0);
  const formatPrice = (value: number) =>
    `${value.toLocaleString(locale)}${t.currency}`;

  const goNext = () => {
    if (step === 1) {
      toast({ title: t.paidTitle, message: t.paidMessage });
    }
    setStep((current) => Math.min(current + 1, 2));
  };

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Steps', slug: 'steps' },
        { name: 'Input', slug: 'input' },
        { name: 'Select', slug: 'select' },
        { name: 'RadioGroup', slug: 'radio-group' },
        { name: 'Checkbox', slug: 'checkbox' },
        { name: 'Timeline', slug: 'timeline' },
        { name: 'Alert', slug: 'alert' },
        { name: 'Card', slug: 'card' },
      ]}
    >
      <div className="g-ex-appbar">
        <div>
          <h3 className="g-ex-appbar-title">{t.appTitle}</h3>
          <p className="g-ex-appbar-sub">{t.appSub}</p>
        </div>
      </div>

      <div className="g-ex-stack">
        <Steps items={t.steps} current={step} />

        <div className="g-ex-cols">
          <div className="g-ex-stack">
            {step === 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.shippingTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="g-ex-stack">
                    <div className="g-ex-cols-even">
                      <Input
                        label={t.recipient}
                        placeholder={t.recipientPlaceholder}
                        autoComplete="name"
                      />
                      <Input
                        label={t.phone}
                        placeholder={t.phonePlaceholder}
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </div>
                    <Input
                      label={t.address}
                      placeholder={t.addressPlaceholder}
                      autoComplete="street-address"
                    />
                    <Select
                      label={t.request}
                      defaultValue="door"
                      options={t.requestOptions}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.paymentTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="g-ex-stack">
                    <RadioGroup
                      label={t.paymentTitle}
                      defaultValue="card"
                    >
                      {t.paymentMethods.map((method, index) => (
                        <Radio
                          key={method.label}
                          value={['card', 'transfer', 'express'][index] ?? 'card'}
                          label={method.label}
                          description={method.desc}
                        />
                      ))}
                    </RadioGroup>
                    <Checkbox label={t.agree} defaultChecked />
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <>
                <Alert variant="double" role="status" title={t.doneTitle}>
                  {t.doneBody}
                </Alert>
                <Card variant="dashed">
                  <CardHeader>
                    <CardTitle>{t.timelineTitle}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Timeline
                      items={t.timeline.map((item, index) => ({
                        title: item.title,
                        description: item.description,
                        time: item.time,
                        status:
                          index === 0
                            ? ('finish' as const)
                            : index === 1
                              ? ('process' as const)
                              : ('wait' as const),
                      }))}
                    />
                  </CardContent>
                </Card>
              </>
            )}

            <div className="g-ex-row-between">
              {step > 0 ? (
                <Button
                  variant="secondary"
                  onClick={() => setStep((current) => current - 1)}
                >
                  {t.prev}
                </Button>
              ) : (
                <span />
              )}
              {step < 2 ? (
                <Button size="lg" onClick={goNext}>
                  {step === 1 ? `${formatPrice(subtotal + SHIPPING)} · ${t.pay}` : t.next}
                </Button>
              ) : (
                <Button size="lg" onClick={() => setStep(0)}>
                  {t.doneButton}
                </Button>
              )}
            </div>
          </div>

          <Card variant="double">
            <CardHeader>
              <CardTitle>{t.summaryTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              {ITEMS.map((item) => (
                <div className="g-ex-summary-row" key={item.id}>
                  <span>
                    {t.itemNames[item.id]}{' '}
                    <span className="g-ex-muted">× {item.qty}</span>
                  </span>
                  <span className="g-ex-price">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
              <div className="g-ex-summary-row">
                <span>{t.subtotal}</span>
                <span className="g-ex-price">{formatPrice(subtotal)}</span>
              </div>
              <div className="g-ex-summary-row">
                <span>{t.shippingFee}</span>
                <span className="g-ex-price">{formatPrice(SHIPPING)}</span>
              </div>
              <div className="g-ex-summary-row is-total">
                <span>{t.total}</span>
                <span className="g-ex-price">
                  {formatPrice(subtotal + SHIPPING)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ExampleShell>
  );
}
