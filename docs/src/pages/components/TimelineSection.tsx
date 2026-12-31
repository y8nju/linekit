import { Timeline, type TimelineItem } from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  ariaLabel: string;
  history: TimelineItem[];
  release: TimelineItem[];
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '세로 이력 레일을 점이 아닌 각진 사각 마커로 표시합니다. 완료는 이중선 마커와 체크 스트로크, 현재는 굵은 선 마커와 안쪽 사각, 대기는 점선 마커, 오류는 × 스트로크이며, 연결선은 완료 뒤 실선·그 외 점선입니다. alternate는 레일을 가운데 두고 양쪽으로 번갈아 배치합니다.',
    ariaLabel: '프로젝트 이력',
    history: [
      { time: '2026-12-01', title: '도면 접수', description: '평면도와 입면도 업로드', status: 'finish' },
      { time: '2026-12-10', title: '구조 검토 완료', description: '하중 계산 승인', status: 'finish' },
      { time: '2026-12-20', title: '시공 중', description: '골조 공사 진행률 60%', status: 'process' },
      { time: '2027-01-15', title: '준공 검사', description: '검사 일정 확정 대기', status: 'wait' },
    ],
    release: [
      { time: 'v0.1.0', title: '첫 배포', description: '기본 컴포넌트 18종', status: 'finish' },
      { time: 'v0.2.0', title: '가이드 사이트 공개', status: 'finish' },
      { time: 'v0.3.0', title: '배포 실패', description: 'CI 토큰 만료로 중단', status: 'error' },
    ],
    props: [
      ['items', 'TimelineItem[]', '필수', '{ title, description?, time?, icon?, status?, key? } 배열'],
      ['items[].status', "'finish' | 'process' | 'wait' | 'error'", "'finish'", '마커·연결선 종류. 완료 이중선 / 현재 굵은 선 / 대기 점선 / 오류 ×'],
      ['items[].time', 'ReactNode', '—', '제목 위 타임스탬프 (tabular-nums)'],
      ['items[].icon', 'ReactNode', '—', '마커 안 글리프(체크·안쪽 사각·×) 대체. 장식용'],
      ['mode', "'left' | 'alternate'", "'left'", 'left는 왼쪽 레일, alternate는 가운데 레일 양쪽 번갈아 배치'],
      ['reverse', 'boolean', 'false', '항목을 역순으로 표시 (원본 배열은 변경하지 않음)'],
      ['size', "'sm' | 'md'", "'md'", '마커와 제목 크기'],
      ['variant', "'default' | 'boxed'", "'default'", 'boxed는 각 항목을 상태별 선 종류의 각진 프레임으로 감쌈'],
      ['ariaLabel', 'string', "'타임라인'", '목록의 접근성 이름'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A vertical history rail with sharp square markers instead of dots: double-line with a check stroke when finished, strong line with an inner square for the current entry, dashed while waiting, and a cross stroke on error. The connector is solid after a finished entry and dashed otherwise; alternate centers the rail and alternates sides.',
    ariaLabel: 'Project history',
    history: [
      { time: '2026-12-01', title: 'Drawing received', description: 'Floor plan and elevations uploaded', status: 'finish' },
      { time: '2026-12-10', title: 'Structural review done', description: 'Load calculations approved', status: 'finish' },
      { time: '2026-12-20', title: 'Under construction', description: 'Frame work at 60%', status: 'process' },
      { time: '2027-01-15', title: 'Final inspection', description: 'Date to be confirmed', status: 'wait' },
    ],
    release: [
      { time: 'v0.1.0', title: 'First release', description: '18 base components', status: 'finish' },
      { time: 'v0.2.0', title: 'Guide site published', status: 'finish' },
      { time: 'v0.3.0', title: 'Deploy failed', description: 'Stopped by an expired CI token', status: 'error' },
    ],
    props: [
      ['items', 'TimelineItem[]', 'required', 'Array of { title, description?, time?, icon?, status?, key? }'],
      ['items[].status', "'finish' | 'process' | 'wait' | 'error'", "'finish'", 'Marker and connector line style: double-line finish, strong-line current, dashed wait, cross on error'],
      ['items[].time', 'ReactNode', '—', 'Timestamp above the title (tabular numerals)'],
      ['items[].icon', 'ReactNode', '—', 'Replaces the marker glyph (check / inner square / cross). Decorative'],
      ['mode', "'left' | 'alternate'", "'left'", 'Left rail, or a centered rail with entries alternating sides'],
      ['reverse', 'boolean', 'false', 'Show items in reverse order without mutating the array'],
      ['size', "'sm' | 'md'", "'md'", 'Marker and title size'],
      ['variant', "'default' | 'boxed'", "'default'", 'Boxed frames each entry by its status line style'],
      ['ariaLabel', 'string', "'Timeline'", 'Accessible name of the list'],
    ],
  },
};

export function TimelineSection() {
  const t = useStrings(STRINGS);
  return (
    <Section id="timeline" no="41" title="Timeline" en={t.subtitle} lead={t.lead}>
      <Demo>
        <div className="g-stack">
          <Timeline items={t.history} ariaLabel={t.ariaLabel} />
          <Timeline items={t.history} mode="alternate" ariaLabel={t.ariaLabel} />
          <Timeline items={t.release} variant="boxed" reverse size="sm" ariaLabel={t.ariaLabel} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Timeline } from 'linekit';

const items = [
  { time: '2026-12-01', title: '도면 접수', status: 'finish' },
  { time: '2026-12-20', title: '시공 중', description: '골조 공사 진행률 60%', status: 'process' },
  { time: '2027-01-15', title: '준공 검사', status: 'wait' },
];

<Timeline items={items} />
<Timeline items={items} mode="alternate" />
<Timeline items={items} variant="boxed" reverse size="sm" />`,
        en: `import { Timeline } from 'linekit';

const items = [
  { time: '2026-12-01', title: 'Drawing received', status: 'finish' },
  { time: '2026-12-20', title: 'Under construction', description: 'Frame progress 60%', status: 'process' },
  { time: '2027-01-15', title: 'Completion inspection', status: 'wait' },
];

<Timeline items={items} />
<Timeline items={items} mode="alternate" />
<Timeline items={items} variant="boxed" reverse size="sm" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
