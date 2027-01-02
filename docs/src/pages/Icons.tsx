import { useMemo, useState } from 'react';
import { Empty, Input, useToast } from 'linekit';
import { icons, SearchIcon, type IconCategory } from 'squarekit';
import { Code, CommandBlock } from '../components/Section';
import { useLanguage, useStrings, type Localized } from '../i18n';

const CATEGORIES: IconCategory[] = [
  'arrows',
  'actions',
  'navigation',
  'user',
  'communication',
  'media',
  'files',
  'commerce',
  'status',
];

const CATEGORY_LABELS: Record<IconCategory, Localized<string>> = {
  arrows: { ko: '방향', en: 'Arrows' },
  actions: { ko: '동작', en: 'Actions' },
  navigation: { ko: '탐색', en: 'Navigation' },
  user: { ko: '사용자', en: 'User' },
  communication: { ko: '소통', en: 'Communication' },
  media: { ko: '미디어', en: 'Media' },
  files: { ko: '파일', en: 'Files' },
  commerce: { ko: '상거래', en: 'Commerce' },
  status: { ko: '상태', en: 'Status' },
};

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  searchLabel: string;
  searchPlaceholder: string;
  all: string;
  categoryLabel: string;
  count: (n: number) => string;
  copyJsx: (name: string) => string;
  copiedTitle: string;
  copiedMessage: (jsx: string) => string;
  copyFailedTitle: string;
  copyFailedMessage: string;
  emptyTitle: string;
  emptyDescription: string;
  reset: string;
  usageTitle: string;
}> = {
  ko: {
    title: '아이콘',
    en: 'Icons',
    lead: 'linekit과 세트로 쓰는 squarekit 아이콘입니다. 24×24 격자에 각진 선으로 그린 아이콘을 클릭하면 JSX가 복사됩니다.',
    searchLabel: '아이콘 검색',
    searchPlaceholder: '이름·키워드 검색',
    all: '전체',
    categoryLabel: '카테고리 필터',
    count: (n) => `${n}개`,
    copyJsx: (name) => `${name} JSX 복사`,
    copiedTitle: '복사됨',
    copiedMessage: (jsx) => `${jsx}를 클립보드에 복사했습니다.`,
    copyFailedTitle: '복사 실패',
    copyFailedMessage: '브라우저가 클립보드 접근을 막았습니다.',
    emptyTitle: '일치하는 아이콘이 없습니다.',
    emptyDescription: '검색어나 카테고리를 바꿔 보세요.',
    reset: '필터 초기화',
    usageTitle: '사용법',
  },
  en: {
    title: 'Icons',
    en: '아이콘',
    lead: 'squarekit icons, made to pair with linekit. Click an icon — drawn with sharp lines on a 24×24 grid — to copy its JSX.',
    searchLabel: 'Search icons',
    searchPlaceholder: 'Search by name or keyword',
    all: 'All',
    categoryLabel: 'Category filter',
    count: (n) => `${n} icons`,
    copyJsx: (name) => `Copy ${name} JSX`,
    copiedTitle: 'Copied',
    copiedMessage: (jsx) => `Copied ${jsx} to your clipboard.`,
    copyFailedTitle: 'Copy failed',
    copyFailedMessage: 'The browser blocked clipboard access.',
    emptyTitle: 'No matching icons.',
    emptyDescription: 'Try a different search or category.',
    reset: 'Reset filters',
    usageTitle: 'Usage',
  },
};

function componentName(name: string): string {
  return `${name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}Icon`;
}

export function Icons() {
  const t = useStrings(STRINGS);
  const { lang } = useLanguage();
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<IconCategory | 'all'>('all');

  const counts = useMemo(() => {
    const map = new Map<IconCategory, number>();
    for (const icon of icons) {
      for (const c of icon.categories) map.set(c, (map.get(c) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return icons.filter((icon) => {
      if (category !== 'all' && !icon.categories.includes(category)) return false;
      if (!q) return true;
      const haystack = [
        icon.name,
        componentName(icon.name),
        ...icon.keywords,
        ...icon.categories.flatMap((c) => [c, CATEGORY_LABELS[c].ko, CATEGORY_LABELS[c].en]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  const copyJsx = async (name: string) => {
    const jsx = `<${componentName(name)} />`;
    try {
      await navigator.clipboard.writeText(jsx);
      toast({ title: t.copiedTitle, message: t.copiedMessage(jsx) });
    } catch {
      toast({
        title: t.copyFailedTitle,
        message: t.copyFailedMessage,
        variant: 'strong',
      });
    }
  };

  return (
    <section className="g-section" aria-labelledby="icons-title">
      <div className="g-section-head">
        <span className="g-section-no">IC</span>
        <h2 id="icons-title">{t.title}</h2>
        <span className="g-section-en">{t.en}</span>
      </div>
      <p className="g-lead">{t.lead}</p>

      <CommandBlock command="npm install github:y8nju/squarekit" />
      <Code title={t.usageTitle}>
        {`import { SearchIcon } from 'squarekit';

<SearchIcon size={24} />`}
      </Code>

      <div className="g-icon-tools">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchLabel}
          leftSlot={<SearchIcon size={16} />}
          containerClassName="g-icon-search"
        />
        <span className="g-icon-count" aria-live="polite">
          {t.count(filtered.length)}
        </span>
      </div>

      <div className="g-icon-chips" role="group" aria-label={t.categoryLabel}>
        <button
          type="button"
          className="g-icon-chip"
          aria-pressed={category === 'all'}
          onClick={() => setCategory('all')}
        >
          {t.all} <span className="g-icon-chip-no">{icons.length}</span>
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className="g-icon-chip"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {CATEGORY_LABELS[c][lang]}{' '}
            <span className="g-icon-chip-no">{counts.get(c) ?? 0}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Empty
          variant="dashed"
          title={t.emptyTitle}
          description={t.emptyDescription}
          action={
            <button
              type="button"
              className="g-icon-chip"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
            >
              {t.reset}
            </button>
          }
        />
      ) : (
        <div className="g-icon-grid">
          {filtered.map((icon) => {
            const Icon = icon.component;
            return (
              <button
                key={icon.name}
                type="button"
                className="g-icon-cell"
                onClick={() => copyJsx(icon.name)}
                aria-label={t.copyJsx(icon.name)}
                title={t.copyJsx(icon.name)}
              >
                <Icon size={28} />
                <span className="g-icon-name">{icon.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
