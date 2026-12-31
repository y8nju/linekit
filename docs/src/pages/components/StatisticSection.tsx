import { Statistic } from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  revenue: string;
  orders: string;
  conversion: string;
  visitors: string;
  won: string;
  count: string;
  people: string;
  vsPrevMonth: string;
  vsPrevWeek: string;
  deltaAriaLabel: (direction: string, value: string) => string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '핵심 수치를 라벨·값·증감으로 보여줍니다. 숫자는 천 단위로 구분되고 tabular-nums로 정렬되며, 증감 방향은 채움이나 색이 아니라 선 화살표와 밑줄 종류(상승 실선·하락 파선·보합 점선)로 구분합니다.',
    revenue: '월 매출',
    orders: '주문 수',
    conversion: '전환율',
    visitors: '방문자',
    won: '원',
    count: '건',
    people: '명',
    vsPrevMonth: '전월 대비',
    vsPrevWeek: '전주 대비',
    deltaAriaLabel: (direction, value) => `${direction === 'up' ? '증가' : direction === 'down' ? '감소' : '변화 없음'} ${value}`,
    props: [
      ['label', 'ReactNode', '—', '값 위의 모노 대문자 라벨'],
      ['value', 'number | string', '필수', '수치. 숫자는 천 단위 구분 + tabular-nums, 문자열은 그대로 표시'],
      ['precision', 'number', '—', '숫자 값의 소수 자릿수'],
      ['groupSeparator / locale', 'boolean / string', "true / —", '천 단위 구분 여부와 숫자 포맷 로케일'],
      ['formatValue', '(value: number) => string', '—', '내장 숫자 포맷을 대체하는 포맷 함수'],
      ['prefix / suffix', 'ReactNode', '—', '값 앞뒤의 단위·기호 (예: ₩, 건)'],
      ['delta', 'number', '—', '부호 있는 증감. 선 화살표 + 방향별 밑줄(상승 실선·하락 파선·보합 점선)로 표시'],
      ['deltaPrecision / deltaSuffix', 'number / ReactNode', 'precision / —', '증감의 소수 자릿수와 단위 (예: %)'],
      ['deltaLabel', 'ReactNode', '—', '증감 옆 캡션 (예: 전월 대비)'],
      ['deltaDirection', "'up' | 'down' | 'flat'", 'delta 부호', '화살표·밑줄 방향 강제 지정'],
      ['deltaAriaLabel', 'string', "'증가/감소/변화 없음 …'", '증감의 접근성 이름'],
      ['description', 'ReactNode', '—', '증감 행 아래 각주'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '값 글자 크기'],
      ['variant', "'default' | 'boxed' | 'dashed' | 'double'", "'default'", '프레임 선 종류. default는 위쪽 실선 규칙만'],
      ['align', "'left' | 'center' | 'right'", "'left'", '라벨·값·증감 정렬'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A headline figure as label, value and delta. Numbers are thousands-grouped with tabular numerals, and the delta direction is carried by a line-drawn arrow plus underline style (solid up, dashed down, dotted flat) — never by fill or color.',
    revenue: 'Monthly revenue',
    orders: 'Orders',
    conversion: 'Conversion',
    visitors: 'Visitors',
    won: 'KRW',
    count: 'orders',
    people: 'people',
    vsPrevMonth: 'vs prev. month',
    vsPrevWeek: 'vs prev. week',
    deltaAriaLabel: (direction, value) => `${direction === 'up' ? 'Increase' : direction === 'down' ? 'Decrease' : 'No change'} ${value}`,
    props: [
      ['label', 'ReactNode', '—', 'Mono uppercase label above the value'],
      ['value', 'number | string', 'required', 'The figure. Numbers are grouped with tabular numerals; strings render as given'],
      ['precision', 'number', '—', 'Fraction digits for a numeric value'],
      ['groupSeparator / locale', 'boolean / string', 'true / —', 'Thousands grouping and number-format locale'],
      ['formatValue', '(value: number) => string', '—', 'Replaces the built-in number formatting'],
      ['prefix / suffix', 'ReactNode', '—', 'Unit or symbol before/after the value (e.g. ₩, %)'],
      ['delta', 'number', '—', 'Signed change, shown with a line arrow and a direction underline (solid up, dashed down, dotted flat)'],
      ['deltaPrecision / deltaSuffix', 'number / ReactNode', 'precision / —', 'Fraction digits and unit for the delta (e.g. %)'],
      ['deltaLabel', 'ReactNode', '—', 'Caption beside the delta (e.g. vs prev. month)'],
      ['deltaDirection', "'up' | 'down' | 'flat'", 'sign of delta', 'Force the arrow/underline direction'],
      ['deltaAriaLabel', 'string', "'Increase / decrease / no change …'", 'Accessible name of the delta'],
      ['description', 'ReactNode', '—', 'Footnote under the delta row'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Value type size'],
      ['variant', "'default' | 'boxed' | 'dashed' | 'double'", "'default'", 'Frame line style; default is a single top rule'],
      ['align', "'left' | 'center' | 'right'", "'left'", 'Alignment of label, value and delta'],
    ],
  },
};

export function StatisticSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="statistic"
      no="38"
      title="Statistic"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-grid-2">
            <Statistic
              label={t.revenue}
              value={12845000}
              suffix={t.won}
              delta={12.4}
              deltaPrecision={1}
              deltaSuffix="%"
              deltaLabel={t.vsPrevMonth}
              deltaAriaLabel={t.deltaAriaLabel('up', '+12.4%')}
            />
            <Statistic
              label={t.orders}
              value={3421}
              suffix={t.count}
              delta={-3.2}
              deltaPrecision={1}
              deltaSuffix="%"
              deltaLabel={t.vsPrevMonth}
              deltaAriaLabel={t.deltaAriaLabel('down', '-3.2%')}
            />
            <Statistic
              label={t.conversion}
              value={4.27}
              precision={2}
              suffix="%"
              delta={0}
              deltaPrecision={1}
              deltaSuffix="%p"
              deltaLabel={t.vsPrevWeek}
              deltaAriaLabel={t.deltaAriaLabel('flat', '0.0%p')}
            />
            <Statistic
              label={t.visitors}
              value={98240}
              suffix={t.people}
              delta={1204}
              deltaLabel={t.vsPrevWeek}
              deltaAriaLabel={t.deltaAriaLabel('up', '+1,204')}
              variant="boxed"
            />
          </div>
          <div className="g-grid-2">
            <Statistic label={t.revenue} value={12845000} prefix="₩" size="sm" variant="dashed" />
            <Statistic label={t.revenue} value={12845000} prefix="₩" size="lg" variant="double" align="right" />
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Statistic } from 'linekit';

<Statistic label="월 매출" value={12845000} suffix="원"
  delta={12.4} deltaPrecision={1} deltaSuffix="%" deltaLabel="전월 대비" />
<Statistic label="주문 수" value={3421} suffix="건" delta={-3.2} deltaSuffix="%" />
<Statistic label="전환율" value={4.27} precision={2} suffix="%" delta={0} deltaSuffix="%p" />
<Statistic label="방문자" value={98240} suffix="명" variant="boxed" />`,
        en: `import { Statistic } from 'linekit';

<Statistic label="Monthly revenue" value={12845000} suffix="KRW"
  delta={12.4} deltaPrecision={1} deltaSuffix="%" deltaLabel="vs prev. month" />
<Statistic label="Orders" value={3421} suffix="orders" delta={-3.2} deltaSuffix="%" />
<Statistic label="Conversion" value={4.27} precision={2} suffix="%" delta={0} deltaSuffix="%p" />
<Statistic label="Visitors" value={98240} suffix="people" variant="boxed" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
