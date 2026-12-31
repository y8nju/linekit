import { useState } from 'react';
import {
  Pagination,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function PaginationSection() {
  const [page, setPage] = useState(6);
  const [smallPage, setSmallPage] = useState(2);
  return (
    <Section
      id="pagination"
      no="20"
      title="Pagination"
      en="Component"
      lead="페이지 탐색입니다. 현재 페이지는 채움이 아니라 이중선과 굵은 숫자로 표시하고 aria-current=&quot;page&quot;를 노출합니다. 먼 페이지는 점선 줄임표로 접힙니다."
    >
      <Demo>
        <div className="g-stack">
          <Pagination page={page} totalPages={20} onPageChange={setPage} />
          <p className="g-note">현재 {page} / 20 페이지</p>
          <Pagination
            page={smallPage}
            totalPages={5}
            onPageChange={setSmallPage}
            size="sm"
          />
          <Pagination page={1} totalPages={10} onPageChange={() => undefined} disabled />
        </div>
      </Demo>
      <Code>{`import { Pagination } from 'linekit';

<Pagination page={page} totalPages={20} onPageChange={setPage} />
<Pagination page={page} totalPages={5} onPageChange={setPage} size="sm" />`}</Code>
      <PropsTable
        rows={[
          ['page / totalPages', 'number', '—', '현재 페이지(1부터)와 전체 페이지 수'],
          ['onPageChange', '(page: number) => void', '—', '페이지 변경 콜백'],
          ['siblingCount / boundaryCount', 'number', '1 / 1', '현재 페이지 양옆·양끝에 고정 표시할 개수'],
          ['size', "'sm' | 'md'", "'md'", '셀 크기'],
          ['disabled / showPrevNext', 'boolean', 'false / true', '전체 비활성, 이전·다음 버튼 표시'],
          ['prevLabel / nextLabel / ariaLabel', 'string', '이전/다음 페이지, 페이지 탐색', '접근성 라벨'],
        ]}
      />
    </Section>
  );
}
