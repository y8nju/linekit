import { useState } from 'react';
import {
  Pagination,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  currentPage: (page: number) => string;
  prevLabel: string;
  nextLabel: string;
  ariaLabel: string;
  pageLabel: (page: number) => string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '페이지 탐색입니다. 현재 페이지는 채움이 아니라 이중선과 굵은 숫자로 표시하고 aria-current="page"를 노출합니다. 먼 페이지는 점선 줄임표로 접힙니다.',
    currentPage: (page) => `현재 ${page} / 20 페이지`,
    prevLabel: '이전 페이지',
    nextLabel: '다음 페이지',
    ariaLabel: '페이지 탐색',
    pageLabel: (page) => `${page} 페이지`,
    props: [
      ['page / totalPages', 'number', '—', '현재 페이지(1부터)와 전체 페이지 수'],
      ['onPageChange', '(page: number) => void', '—', '페이지 변경 콜백'],
      ['siblingCount / boundaryCount', 'number', '1 / 1', '현재 페이지 양옆·양끝에 고정 표시할 개수'],
      ['size', "'sm' | 'md'", "'md'", '셀 크기'],
      ['disabled / showPrevNext', 'boolean', 'false / true', '전체 비활성, 이전·다음 버튼 표시'],
      ['prevLabel / nextLabel / ariaLabel', 'string', '이전/다음 페이지, 페이지 탐색', '이전·다음 버튼과 nav 랜드마크의 접근성 라벨'],
      ['pageLabel', 'string | ((page: number) => string)', "(page) => `${page} 페이지`", '숫자 페이지 버튼 aria-label. 문자열이면 {page} 템플릿'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Page navigation. The current page is marked with a double line and a bold number rather than a fill, and exposes aria-current="page". Distant pages collapse into a dashed ellipsis.',
    currentPage: (page) => `Page ${page} of 20`,
    prevLabel: 'Previous page',
    nextLabel: 'Next page',
    ariaLabel: 'Page navigation',
    pageLabel: (page) => `Page ${page}`,
    props: [
      ['page / totalPages', 'number', '—', 'Current page (from 1) and total page count'],
      ['onPageChange', '(page: number) => void', '—', 'Callback when the page changes'],
      ['siblingCount / boundaryCount', 'number', '1 / 1', 'Pages always shown beside the current page and at both ends'],
      ['size', "'sm' | 'md'", "'md'", 'Cell size'],
      ['disabled / showPrevNext', 'boolean', 'false / true', 'Disable everything; show prev/next buttons'],
      ['prevLabel / nextLabel / ariaLabel', 'string', 'Previous page / Next page, Page navigation', 'Accessible labels for prev/next buttons and the nav landmark'],
      ['pageLabel', 'string | ((page: number) => string)', "(page) => `Page ${page}`", 'aria-label for numbered page buttons; a string is a {page} template'],
    ],
  },
};

export function PaginationSection() {
  const t = useStrings(STRINGS);
  const [page, setPage] = useState(6);
  const [smallPage, setSmallPage] = useState(2);
  const labels = {
    prevLabel: t.prevLabel,
    nextLabel: t.nextLabel,
    ariaLabel: t.ariaLabel,
    pageLabel: t.pageLabel,
  };
  return (
    <Section
      id="pagination"
      no="21"
      title="Pagination"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Pagination page={page} totalPages={20} onPageChange={setPage} {...labels} />
          <p className="g-note">{t.currentPage(page)}</p>
          <Pagination
            page={smallPage}
            totalPages={5}
            onPageChange={setSmallPage}
            size="sm"
            {...labels}
          />
          <Pagination page={1} totalPages={10} onPageChange={() => undefined} disabled {...labels} />
        </div>
      </Demo>
      <Code>{`import { Pagination } from 'linekit';

<Pagination page={page} totalPages={20} onPageChange={setPage} />
<Pagination page={page} totalPages={5} onPageChange={setPage} size="sm" />`}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
