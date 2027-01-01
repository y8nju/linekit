import { useState } from 'react';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Progress,
  Segmented,
  Statistic,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'linekit';
import { useLanguage, useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

type Period = 'week' | 'month' | 'quarter';

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  appTitle: string;
  appSub: string;
  exportLabel: string;
  periods: [string, string, string];
  stats: { label: string; suffix?: string; deltaLabel: string }[];
  chartTitle: string;
  chartDays: string[];
  goalTitle: string;
  goalLabel: string;
  goalNote: string;
  teamTitle: string;
  teamNote: string;
  tableTitle: string;
  tableHead: [string, string, string, string];
  orders: { id: string; customer: string; status: string; strong?: boolean }[];
}> = {
  ko: {
    title: '대시보드',
    en: 'Dashboard',
    lead: 'Statistic·Progress·Table을 조합한 운영 대시보드입니다. 기간을 바꾸면 지표가 함께 바뀝니다.',
    appTitle: '운영 현황',
    appSub: '2027년 1월 · 서울 지점',
    exportLabel: '내보내기',
    periods: ['주간', '월간', '분기'],
    stats: [
      { label: '매출', suffix: '원', deltaLabel: '전기간 대비' },
      { label: '주문', suffix: '건', deltaLabel: '전기간 대비' },
      { label: '신규 고객', suffix: '명', deltaLabel: '전기간 대비' },
      { label: '반품률', suffix: '%', deltaLabel: '전기간 대비' },
    ],
    chartTitle: '요일별 주문',
    chartDays: ['월', '화', '수', '목', '금', '토', '일'],
    goalTitle: '이번 달 목표',
    goalLabel: '매출 목표 달성률',
    goalNote: '목표 1억 2,000만 원 중 8,640만 원 달성',
    teamTitle: '오늘 근무 팀',
    teamNote: '6명 중 4명 접속 중',
    tableTitle: '최근 주문',
    tableHead: ['주문번호', '고객', '금액', '상태'],
    orders: [
      { id: '#10482', customer: '아루', status: '배송 중', strong: true },
      { id: '#10481', customer: '아루', status: '결제 완료' },
      { id: '#10480', customer: '아루', status: '준비 중' },
      { id: '#10479', customer: '아루', status: '배송 완료' },
    ],
  },
  en: {
    title: 'Dashboard',
    en: '대시보드',
    lead: 'An operations dashboard combining Statistic, Progress, and Table. Switching the period updates every figure.',
    appTitle: 'Operations overview',
    appSub: 'January 2027 · Seoul branch',
    exportLabel: 'Export',
    periods: ['Week', 'Month', 'Quarter'],
    stats: [
      { label: 'Revenue', suffix: ' KRW', deltaLabel: 'vs. previous' },
      { label: 'Orders', deltaLabel: 'vs. previous' },
      { label: 'New customers', deltaLabel: 'vs. previous' },
      { label: 'Return rate', suffix: '%', deltaLabel: 'vs. previous' },
    ],
    chartTitle: 'Orders by weekday',
    chartDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    goalTitle: 'Monthly goal',
    goalLabel: 'Revenue goal progress',
    goalNote: '86.4M of 120M KRW reached',
    teamTitle: 'Team on shift today',
    teamNote: '4 of 6 online',
    tableTitle: 'Recent orders',
    tableHead: ['Order', 'Customer', 'Amount', 'Status'],
    orders: [
      { id: '#10482', customer: 'aru', status: 'Shipping', strong: true },
      { id: '#10481', customer: 'aru', status: 'Paid' },
      { id: '#10480', customer: 'aru', status: 'Preparing' },
      { id: '#10479', customer: 'aru', status: 'Delivered' },
    ],
  },
};

const DATA: Record<
  Period,
  { values: number[]; deltas: number[]; bars: number[] }
> = {
  week: {
    values: [21480000, 1284, 312, 1.8],
    deltas: [6.2, 4.1, -2.4, -0.3],
    bars: [142, 168, 155, 190, 236, 284, 201],
  },
  month: {
    values: [86400000, 5210, 1408, 2.1],
    deltas: [12.4, 8.9, 15.2, 0.2],
    bars: [612, 704, 668, 745, 902, 1084, 795],
  },
  quarter: {
    values: [241900000, 14932, 3905, 2.4],
    deltas: [18.7, 11.3, 9.6, -0.5],
    bars: [1710, 1985, 1862, 2104, 2548, 3012, 2230],
  },
};

const AMOUNTS = [128000, 45200, 89000, 234000];
const TEAM = ['아루', '아루', '아루', '아루', '아루', '아루'];

export function DashboardExample() {
  const t = useStrings(STRINGS);
  const { lang } = useLanguage();
  const [period, setPeriod] = useState<Period>('month');
  const data = DATA[period];
  const maxBar = Math.max(...data.bars);
  const locale = lang === 'ko' ? 'ko-KR' : 'en-US';

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Statistic', slug: 'statistic' },
        { name: 'Segmented', slug: 'segmented' },
        { name: 'Progress', slug: 'progress' },
        { name: 'Table', slug: 'table' },
        { name: 'Badge', slug: 'badge' },
        { name: 'Avatar', slug: 'avatar' },
        { name: 'Card', slug: 'card' },
        { name: 'Button', slug: 'button' },
      ]}
    >
      <div className="g-ex-appbar">
        <div>
          <h3 className="g-ex-appbar-title">{t.appTitle}</h3>
          <p className="g-ex-appbar-sub">{t.appSub}</p>
        </div>
        <div className="g-ex-spacer g-ex-row">
          <Segmented
            ariaLabel={t.periods.join(' / ')}
            value={period}
            onValueChange={(value) => setPeriod(value as Period)}
            options={[
              { label: t.periods[0], value: 'week' },
              { label: t.periods[1], value: 'month' },
              { label: t.periods[2], value: 'quarter' },
            ]}
          />
          <Button variant="secondary">{t.exportLabel}</Button>
        </div>
      </div>

      <div className="g-ex-stack">
        <div className="g-ex-stats">
          {t.stats.map((stat, index) => (
            <Statistic
              key={stat.label}
              variant="boxed"
              label={stat.label}
              value={data.values[index] ?? 0}
              suffix={stat.suffix}
              delta={data.deltas[index]}
              deltaSuffix="%"
              deltaLabel={stat.deltaLabel}
              locale={locale}
            />
          ))}
        </div>

        <div className="g-ex-cols">
          <Card>
            <CardHeader>
              <CardTitle>{t.chartTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="g-ex-bars">
                {data.bars.map((value, index) => (
                  <div className="g-ex-bar-row" key={t.chartDays[index]}>
                    <span>{t.chartDays[index]}</span>
                    <span className="g-ex-bar-track" aria-hidden="true">
                      <span
                        className="g-ex-bar-fill"
                        style={{ width: `${(value / maxBar) * 100}%` }}
                      />
                    </span>
                    <span className="g-ex-bar-value">
                      {value.toLocaleString(locale)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="g-ex-stack">
            <Card variant="double">
              <CardHeader>
                <CardTitle>{t.goalTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress label={t.goalLabel} value={72} showValue />
                <p className="g-ex-muted" style={{ margin: '10px 0 0' }}>
                  {t.goalNote}
                </p>
              </CardContent>
            </Card>
            <Card variant="dashed">
              <CardHeader>
                <CardTitle>{t.teamTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <AvatarGroup
                  max={4}
                  overflowLabel={(count) =>
                    lang === 'ko' ? `${count}명 더 있음` : `${count} more`
                  }
                >
                  {TEAM.map((name, index) => (
                    <Avatar
                      key={`${name}-${index}`}
                      name={name}
                      status={index < 4 ? 'online' : 'offline'}
                      statusLabel={
                        lang === 'ko'
                          ? index < 4
                            ? '온라인'
                            : '오프라인'
                          : index < 4
                            ? 'online'
                            : 'offline'
                      }
                    />
                  ))}
                </AvatarGroup>
                <p className="g-ex-muted" style={{ margin: '10px 0 0' }}>
                  {t.teamNote}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <h4 className="g-ex-strong" style={{ margin: '0 0 12px' }}>
            {t.tableTitle}
          </h4>
          <Table>
            <TableHeader>
              <TableRow>
                {t.tableHead.map((head, index) => (
                  <TableHead key={head} align={index === 2 ? 'right' : 'left'}>
                    {head}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {t.orders.map((order, index) => (
                <TableRow key={order.id}>
                  <TableCell numeric>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell numeric align="right">
                    {(AMOUNTS[index] ?? 0).toLocaleString(locale)}
                    {lang === 'ko' ? '원' : ' KRW'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={order.strong ? 'strong' : 'dashed'}>
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </ExampleShell>
  );
}
