import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'linekit';
import { Section } from '../components/Section';

export function Accessibility() {
  return (
    <Section
      id="accessibility"
      no="04"
      title="접근성"
      en="Accessibility"
      lead="두 컬러 제약 안에서도 WCAG 기준을 지키는 것이 linekit의 전제입니다. 위계는 색을 옅게 만드는 대신 선의 종류·굵기와 글자 굵기·크기로 만듭니다."
    >
      <h3 className="g-h3">대비 규칙</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>토큰</TableHead>
            <TableHead>투명도</TableHead>
            <TableHead>흰 배경 대비</TableHead>
            <TableHead>사용 범위</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text</code></TableCell>
            <TableCell numeric>1.00</TableCell>
            <TableCell numeric>약 5.1:1</TableCell>
            <TableCell>본문·제목</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-secondary</code></TableCell>
            <TableCell numeric>0.94</TableCell>
            <TableCell numeric>약 4.8:1</TableCell>
            <TableCell>보조 설명·레이블 (AA 통과)</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-muted</code></TableCell>
            <TableCell numeric>0.90</TableCell>
            <TableCell numeric>약 4.6:1</TableCell>
            <TableCell>메타 정보·비활성 탭 (AA 통과)</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-text-faint</code></TableCell>
            <TableCell numeric>0.70</TableCell>
            <TableCell numeric>약 3.4:1</TableCell>
            <TableCell>플레이스홀더·비활성 텍스트 전용</TableCell>
          </TableRow>
          <TableRow>
            <TableCell><code className="g-token-name">--lk-line-medium</code></TableCell>
            <TableCell numeric>0.65</TableCell>
            <TableCell numeric>3:1 이상</TableCell>
            <TableCell>비텍스트 경계선 (WCAG 1.4.11)</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="g-note">
        <strong>규칙</strong> — 읽어야 하는 텍스트는 투명도 0.90 아래로 내리지
        않습니다. <code>--lk-red-rgb</code>를 재정의할 때도 같은 대비를
        유지하세요.
      </p>

      <h3 className="g-h3">키보드 조작</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>컴포넌트</TableHead>
            <TableHead>키</TableHead>
            <TableHead>동작</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Tabs</TableCell>
            <TableCell>
              <span className="g-kbd">←</span> <span className="g-kbd">→</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>탭 이동과 동시에 활성화 (roving tabindex). 초기값이 없어도 첫 탭으로 진입할 수 있습니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Modal</TableCell>
            <TableCell><span className="g-kbd">Esc</span> <span className="g-kbd">Tab</span></TableCell>
            <TableCell>Esc로 닫기, 포커스 트랩, 닫을 때 원래 위치로 포커스 복원.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Checkbox / Switch</TableCell>
            <TableCell><span className="g-kbd">Space</span></TableCell>
            <TableCell>토글. Switch는 role="switch" + aria-checked를 노출합니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>RadioGroup</TableCell>
            <TableCell>
              <span className="g-kbd">↑</span> <span className="g-kbd">↓</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>이동과 동시에 선택 (roving tabindex, 비활성 항목 건너뜀). 네이티브 radio라 폼 제출도 동작합니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Tooltip</TableCell>
            <TableCell>호버 / 포커스 <span className="g-kbd">Esc</span></TableCell>
            <TableCell>호버와 키보드 포커스 모두에서 열리고 Esc로 닫힙니다. aria-describedby로 트리거와 연결됩니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Alert / Pagination</TableCell>
            <TableCell><span className="g-kbd">Tab</span> <span className="g-kbd">Enter</span></TableCell>
            <TableCell>Alert는 role=&quot;status&quot;/&quot;alert&quot;로 공지되고, Pagination 현재 페이지는 aria-current=&quot;page&quot;와 이중선으로 표시됩니다.</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Toast</TableCell>
            <TableCell>호버 / 포커스</TableCell>
            <TableCell>자동 닫힘 타이머가 멈춥니다. 상시 라이브 영역이 스크린리더에 알립니다.</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="g-note">
        모든 인터랙티브 요소는 포커스 링(점선 외곽선)을 표시하고,{' '}
        <code>prefers-reduced-motion</code> 환경에서는 애니메이션이 사실상
        꺼집니다(<code>base.css</code> 포함 시).
      </p>
    </Section>
  );
}
