import { useState } from 'react';
import {
  Badge,
  Checkbox,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  headCheck: string;
  headItem: string;
  headDimension: string;
  headStatus: string;
  frameCheckLabel: string;
  frameItem: string;
  doneBadge: string;
  partitionCheckLabel: string;
  partitionItem: string;
  reviewingBadge: string;
  discardedCheckLabel: string;
  discardedItem: string;
  discardedBadge: string;
  total: string;
  emptyMessage: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '외곽 프레임(framed)과 세로 그리드 선(grid)을 토글할 수 있는 표입니다. 이 가이드의 props 표도 모두 이 컴포넌트로 그려져 있습니다.',
    headCheck: '확인',
    headItem: '항목',
    headDimension: '치수 (MM)',
    headStatus: '상태',
    frameCheckLabel: '외곽 프레임 검수',
    frameItem: '외곽 프레임',
    doneBadge: '완료',
    partitionCheckLabel: '내부 칸막이 검수',
    partitionItem: '내부 칸막이 (dashed 행)',
    reviewingBadge: '검토 중',
    discardedCheckLabel: '폐기 항목',
    discardedItem: '폐기 항목 (muted 행)',
    discardedBadge: '폐기',
    total: '합계',
    emptyMessage: '표시할 항목이 없습니다.',
    props: [
      ['framed', 'boolean', 'true', '각진 외곽 프레임 박스로 감쌈'],
      ['grid', 'boolean', 'false', '열 사이 세로 헤어라인'],
      ['TableRow muted / dashed', 'boolean', 'false', '옅은 행 / 점선 구분 행'],
      ['TableHead·Cell align', "'left' | 'center' | 'right'", "'left'", '셀 정렬'],
      ['TableHead·Cell numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
      ['TableEmpty colSpan', 'number (필수)', '—', '빈 상태 행. children으로 문구 교체 가능(기본 "표시할 항목이 없습니다.")'],
      ['슬롯', 'TableHeader / TableBody / TableFooter / TableCaption', '—', '시맨틱 표 구조 그대로'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A table with a toggleable outer frame (framed) and vertical grid lines (grid). Every props table in this guide is drawn with this component.',
    headCheck: 'Check',
    headItem: 'Item',
    headDimension: 'Dimension (MM)',
    headStatus: 'Status',
    frameCheckLabel: 'Inspect outer frame',
    frameItem: 'Outer frame',
    doneBadge: 'Done',
    partitionCheckLabel: 'Inspect inner partition',
    partitionItem: 'Inner partition (dashed row)',
    reviewingBadge: 'In review',
    discardedCheckLabel: 'Discarded item',
    discardedItem: 'Discarded item (muted row)',
    discardedBadge: 'Discarded',
    total: 'Total',
    emptyMessage: 'No items to display.',
    props: [
      ['framed', 'boolean', 'true', 'Wrap in a sharp-cornered outer frame box'],
      ['grid', 'boolean', 'false', 'Vertical hairlines between columns'],
      ['TableRow muted / dashed', 'boolean', 'false', 'Faded row / dashed separator row'],
      ['TableHead·Cell align', "'left' | 'center' | 'right'", "'left'", 'Cell alignment'],
      ['TableHead·Cell numeric', 'boolean', 'false', 'tabular-nums number alignment'],
      ['TableEmpty colSpan', 'number (required)', '—', 'Empty-state row. Pass children to localize the text (default "No items to display.")'],
      ['Slots', 'TableHeader / TableBody / TableFooter / TableCaption', '—', 'Plain semantic table structure'],
    ],
  },
};

export function TableSection() {
  const t = useStrings(STRINGS);
  const [grid, setGrid] = useState(true);
  const [framed, setFramed] = useState(true);
  return (
    <Section
      id="table"
      no="16"
      title="Table"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Switch label="grid" checked={grid} onCheckedChange={setGrid} />
            <Switch label="framed" checked={framed} onCheckedChange={setFramed} />
          </div>
          <Table grid={grid} framed={framed}>
            <TableHeader>
              <TableRow>
                <TableHead align="center">{t.headCheck}</TableHead>
                <TableHead>{t.headItem}</TableHead>
                <TableHead align="right">{t.headDimension}</TableHead>
                <TableHead>{t.headStatus}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell align="center">
                  <Checkbox defaultChecked aria-label={t.frameCheckLabel} />
                </TableCell>
                <TableCell>{t.frameItem}</TableCell>
                <TableCell align="right" numeric>1,200.0</TableCell>
                <TableCell><Badge variant="soft">{t.doneBadge}</Badge></TableCell>
              </TableRow>
              <TableRow dashed>
                <TableCell align="center">
                  <Checkbox aria-label={t.partitionCheckLabel} />
                </TableCell>
                <TableCell>{t.partitionItem}</TableCell>
                <TableCell align="right" numeric>840.5</TableCell>
                <TableCell><Badge variant="dashed">{t.reviewingBadge}</Badge></TableCell>
              </TableRow>
              <TableRow muted>
                <TableCell align="center">
                  <Checkbox disabled aria-label={t.discardedCheckLabel} />
                </TableCell>
                <TableCell>{t.discardedItem}</TableCell>
                <TableCell align="right" numeric>—</TableCell>
                <TableCell><Badge strikethrough>{t.discardedBadge}</Badge></TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>{t.total}</TableCell>
                <TableCell align="right" numeric>2,040.5</TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
          <Table>
            <TableBody>
              <TableEmpty colSpan={3}>{t.emptyMessage}</TableEmpty>
            </TableBody>
          </Table>
        </div>
      </Demo>
      <Code>{{
        ko: `import {
  Table, TableHeader, TableBody, TableRow,
  TableHead, TableCell, TableEmpty,
} from 'linekit';

<Table grid>
  <TableHeader>
    <TableRow>
      <TableHead>항목</TableHead>
      <TableHead align="right">치수 (MM)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow dashed>
      <TableCell>내부 칸막이</TableCell>
      <TableCell align="right" numeric>840.5</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
        en: `import {
  Table, TableHeader, TableBody, TableRow,
  TableHead, TableCell, TableEmpty,
} from 'linekit';

<Table grid>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead align="right">Dimension (MM)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow dashed>
      <TableCell>Inner partition</TableCell>
      <TableCell align="right" numeric>840.5</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
