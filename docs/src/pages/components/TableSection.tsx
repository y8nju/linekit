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
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function TableSection() {
  const [grid, setGrid] = useState(true);
  const [framed, setFramed] = useState(true);
  return (
    <Section
      id="table"
      no="15"
      title="Table"
      en="Component"
      lead="외곽 프레임(framed)과 세로 그리드 선(grid)을 토글할 수 있는 표입니다. 이 가이드의 props 표도 모두 이 컴포넌트로 그려져 있습니다."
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
                <TableHead align="center">확인</TableHead>
                <TableHead>항목</TableHead>
                <TableHead align="right">치수 (MM)</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell align="center">
                  <Checkbox defaultChecked aria-label="외곽 프레임 검수" />
                </TableCell>
                <TableCell>외곽 프레임</TableCell>
                <TableCell align="right" numeric>1,200.0</TableCell>
                <TableCell><Badge variant="soft">완료</Badge></TableCell>
              </TableRow>
              <TableRow dashed>
                <TableCell align="center">
                  <Checkbox aria-label="내부 칸막이 검수" />
                </TableCell>
                <TableCell>내부 칸막이 (dashed 행)</TableCell>
                <TableCell align="right" numeric>840.5</TableCell>
                <TableCell><Badge variant="dashed">검토 중</Badge></TableCell>
              </TableRow>
              <TableRow muted>
                <TableCell align="center">
                  <Checkbox disabled aria-label="폐기 항목" />
                </TableCell>
                <TableCell>폐기 항목 (muted 행)</TableCell>
                <TableCell align="right" numeric>—</TableCell>
                <TableCell><Badge strikethrough>폐기</Badge></TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>합계</TableCell>
                <TableCell align="right" numeric>2,040.5</TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          </Table>
          <Table>
            <TableBody>
              <TableEmpty colSpan={3} />
            </TableBody>
          </Table>
        </div>
      </Demo>
      <Code>{`import {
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
</Table>`}</Code>
      <PropsTable
        rows={[
          ['framed', 'boolean', 'true', '각진 외곽 프레임 박스로 감쌈'],
          ['grid', 'boolean', 'false', '열 사이 세로 헤어라인'],
          ['TableRow muted / dashed', 'boolean', 'false', '옅은 행 / 점선 구분 행'],
          ['TableHead·Cell align', "'left' | 'center' | 'right'", "'left'", '셀 정렬'],
          ['TableHead·Cell numeric', 'boolean', 'false', 'tabular-nums 숫자 정렬'],
          ['TableEmpty colSpan', 'number (필수)', '—', '빈 상태 행. 기본 문구 "표시할 항목이 없습니다."'],
          ['슬롯', 'TableHeader / TableBody / TableFooter / TableCaption', '—', '시맨틱 표 구조 그대로'],
        ]}
      />
    </Section>
  );
}
