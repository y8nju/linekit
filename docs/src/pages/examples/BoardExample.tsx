import { useMemo, useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  DropdownMenu,
  Empty,
  Input,
  Modal,
  Pagination,
  Segmented,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  useToast,
} from 'linekit';
import { useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

interface Post {
  id: number;
  category: string;
  author: string;
  date: string;
  views: number;
  pinned?: boolean;
}

const POSTS: Post[] = [
  { id: 128, category: 'notice', author: '아루', date: '01.02', views: 1204, pinned: true },
  { id: 127, category: 'question', author: '아루', date: '01.02', views: 342 },
  { id: 126, category: 'share', author: '아루', date: '01.01', views: 891 },
  { id: 125, category: 'question', author: '아루', date: '01.01', views: 128 },
  { id: 124, category: 'share', author: '아루', date: '12.31', views: 764 },
  { id: 123, category: 'free', author: '아루', date: '12.31', views: 456 },
  { id: 122, category: 'question', author: '아루', date: '12.30', views: 98 },
  { id: 121, category: 'free', author: '아루', date: '12.30', views: 533 },
  { id: 120, category: 'share', author: '아루', date: '12.29', views: 1020 },
];

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  appTitle: string;
  appSub: string;
  write: string;
  searchLabel: string;
  searchPlaceholder: string;
  categories: { value: string; label: string }[];
  categoryNames: Record<string, string>;
  titles: Record<number, string>;
  authors: Record<string, string>;
  tableHead: [string, string, string, string, string, string];
  pinned: string;
  rowMenu: string;
  menuOpen: string;
  menuCopy: string;
  menuReport: string;
  emptyTitle: string;
  emptyDesc: string;
  resetSearch: string;
  modalTitle: string;
  modalDesc: string;
  postTitle: string;
  postTitlePlaceholder: string;
  postBody: string;
  postBodyPlaceholder: string;
  cancel: string;
  publish: string;
  publishedTitle: string;
  publishedMessage: string;
  closeLabel: string;
  pageLabel: (page: number) => string;
  prevLabel: string;
  nextLabel: string;
  paginationLabel: string;
}> = {
  ko: {
    title: '게시판',
    en: 'Board',
    lead: '검색과 분류 필터가 실제로 동작하는 게시판입니다. 글쓰기 버튼은 Modal을 엽니다.',
    appTitle: '커뮤니티 게시판',
    appSub: '질문하고, 나누고, 기록하는 곳',
    write: '글쓰기',
    searchLabel: '게시글 검색',
    searchPlaceholder: '제목으로 검색',
    categories: [
      { value: 'all', label: '전체' },
      { value: 'notice', label: '공지' },
      { value: 'question', label: '질문' },
      { value: 'share', label: '공유' },
      { value: 'free', label: '자유' },
    ],
    categoryNames: { notice: '공지', question: '질문', share: '공유', free: '자유' },
    titles: {
      128: '2027년 운영 정책 안내',
      127: '다크 테마에서 액센트 컬러 바꾸는 법',
      126: '대시보드 레이아웃 공유합니다',
      125: '테이블 정렬은 어떻게 붙이나요?',
      124: '점선으로 만든 빈 상태 모음',
      123: '연말 회고: 선만으로 UI 만들기',
      122: 'Modal 포커스 트랩 질문',
      121: '키보드 단축키 정리해 봤어요',
      120: '설정 화면 템플릿 공유',
    },
    authors: {},
    tableHead: ['번호', '분류', '제목', '작성자', '날짜', '조회'],
    pinned: '고정',
    rowMenu: '게시글 메뉴',
    menuOpen: '열기',
    menuCopy: '링크 복사',
    menuReport: '신고하기',
    emptyTitle: '검색 결과가 없습니다',
    emptyDesc: '다른 검색어나 분류를 시도해 보세요.',
    resetSearch: '검색 초기화',
    modalTitle: '새 글 쓰기',
    modalDesc: '제목과 내용을 입력해 게시판에 올립니다.',
    postTitle: '제목',
    postTitlePlaceholder: '제목을 입력하세요',
    postBody: '내용',
    postBodyPlaceholder: '내용을 입력하세요',
    cancel: '취소',
    publish: '게시하기',
    publishedTitle: '게시 완료',
    publishedMessage: '새 글이 게시판에 올라갔습니다.',
    closeLabel: '닫기',
    pageLabel: (page) => `${page} 페이지`,
    prevLabel: '이전 페이지',
    nextLabel: '다음 페이지',
    paginationLabel: '게시판 페이지 탐색',
  },
  en: {
    title: 'Board',
    en: '게시판',
    lead: 'A board where search and category filters actually work. The write button opens a Modal.',
    appTitle: 'Community board',
    appSub: 'Ask, share, and keep a record',
    write: 'Write post',
    searchLabel: 'Search posts',
    searchPlaceholder: 'Search by title',
    categories: [
      { value: 'all', label: 'All' },
      { value: 'notice', label: 'Notice' },
      { value: 'question', label: 'Question' },
      { value: 'share', label: 'Share' },
      { value: 'free', label: 'Free' },
    ],
    categoryNames: { notice: 'Notice', question: 'Question', share: 'Share', free: 'Free' },
    titles: {
      128: '2027 community policy update',
      127: 'How to change the accent color in dark mode',
      126: 'Sharing my dashboard layout',
      125: 'How do I add table sorting?',
      124: 'Empty states drawn with dashed lines',
      123: 'Year-end notes: UI from lines only',
      122: 'Question about the Modal focus trap',
      121: 'I mapped out the keyboard shortcuts',
      120: 'Settings screen template to share',
    },
    authors: {
      아루: 'aru',
    },
    tableHead: ['No.', 'Category', 'Title', 'Author', 'Date', 'Views'],
    pinned: 'Pinned',
    rowMenu: 'Post menu',
    menuOpen: 'Open',
    menuCopy: 'Copy link',
    menuReport: 'Report',
    emptyTitle: 'No matching posts',
    emptyDesc: 'Try a different search or category.',
    resetSearch: 'Reset search',
    modalTitle: 'Write a post',
    modalDesc: 'Add a title and body to publish to the board.',
    postTitle: 'Title',
    postTitlePlaceholder: 'Enter a title',
    postBody: 'Body',
    postBodyPlaceholder: 'Write your post',
    cancel: 'Cancel',
    publish: 'Publish',
    publishedTitle: 'Published',
    publishedMessage: 'Your post is now on the board.',
    closeLabel: 'Close',
    pageLabel: (page) => `Page ${page}`,
    prevLabel: 'Previous page',
    nextLabel: 'Next page',
    paginationLabel: 'Board pages',
  },
};

const PAGE_SIZE = 5;

export function BoardExample() {
  const t = useStrings(STRINGS);
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  const visible = useMemo(
    () =>
      POSTS.filter((post) => {
        const inCategory = category === 'all' || post.category === category;
        const inQuery =
          query.trim() === '' ||
          (t.titles[post.id] ?? '')
            .toLowerCase()
            .includes(query.trim().toLowerCase());
        return inCategory && inQuery;
      }),
    [category, query, t]
  );

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Input', slug: 'input' },
        { name: 'Segmented', slug: 'segmented' },
        { name: 'Table', slug: 'table' },
        { name: 'Badge', slug: 'badge' },
        { name: 'Avatar', slug: 'avatar' },
        { name: 'DropdownMenu', slug: 'dropdown-menu' },
        { name: 'Pagination', slug: 'pagination' },
        { name: 'Modal', slug: 'modal' },
        { name: 'Empty', slug: 'empty' },
      ]}
    >
      <div className="g-ex-appbar">
        <div>
          <h3 className="g-ex-appbar-title">{t.appTitle}</h3>
          <p className="g-ex-appbar-sub">{t.appSub}</p>
        </div>
        <div className="g-ex-spacer">
          <Button onClick={() => setModalOpen(true)}>{t.write}</Button>
        </div>
      </div>

      <div className="g-ex-stack">
        <div className="g-ex-row-between">
          <Segmented
            ariaLabel={t.categories.map((item) => item.label).join(' / ')}
            value={category}
            onValueChange={(value) => {
              setCategory(value);
              setPage(1);
            }}
            options={t.categories}
          />
          <div style={{ flex: '1 1 220px', maxWidth: 320 }}>
            <Input
              label={t.searchLabel}
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>

        {pageItems.length === 0 ? (
          <Empty
            title={t.emptyTitle}
            description={t.emptyDesc}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setPage(1);
                }}
              >
                {t.resetSearch}
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {t.tableHead.map((head, index) => (
                  <TableHead
                    key={head}
                    align={index === 5 ? 'right' : 'left'}
                  >
                    {head}
                  </TableHead>
                ))}
                <TableHead align="right">
                  <span className="g-ex-muted">{t.rowMenu}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageItems.map((post) => {
                const author = t.authors[post.author] ?? post.author;
                return (
                  <TableRow key={post.id}>
                    <TableCell numeric>{post.id}</TableCell>
                    <TableCell>
                      <Badge
                        size="sm"
                        variant={post.pinned ? 'strong' : 'dashed'}
                      >
                        {post.pinned
                          ? t.pinned
                          : t.categoryNames[post.category]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className={post.pinned ? 'g-ex-strong' : undefined}>
                        {t.titles[post.id]}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="g-ex-row" style={{ flexWrap: 'nowrap' }}>
                        <Avatar name={author} size="sm" />
                        {author}
                      </span>
                    </TableCell>
                    <TableCell numeric>{post.date}</TableCell>
                    <TableCell numeric align="right">
                      {post.views.toLocaleString()}
                    </TableCell>
                    <TableCell align="right">
                      <DropdownMenu
                        trigger={
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`${t.titles[post.id]} — ${t.rowMenu}`}
                          >
                            ···
                          </Button>
                        }
                        items={[
                          { label: t.menuOpen },
                          { label: t.menuCopy },
                          { separator: true },
                          { label: t.menuReport },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}

        {totalPages > 1 && (
          <div className="g-ex-row" style={{ justifyContent: 'center' }}>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              pageLabel={t.pageLabel}
              prevLabel={t.prevLabel}
              nextLabel={t.nextLabel}
              ariaLabel={t.paginationLabel}
            />
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.modalTitle}
        description={t.modalDesc}
        closeLabel={t.closeLabel}
        footer={
          <div className="g-ex-row" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              {t.cancel}
            </Button>
            <Button
              onClick={() => {
                setModalOpen(false);
                toast({
                  title: t.publishedTitle,
                  message: t.publishedMessage,
                });
              }}
            >
              {t.publish}
            </Button>
          </div>
        }
      >
        <div className="g-ex-stack">
          <Input label={t.postTitle} placeholder={t.postTitlePlaceholder} />
          <Textarea
            label={t.postBody}
            placeholder={t.postBodyPlaceholder}
            rows={5}
          />
        </div>
      </Modal>
    </ExampleShell>
  );
}
