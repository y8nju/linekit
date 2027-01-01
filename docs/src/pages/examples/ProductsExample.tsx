import { useMemo, useState } from 'react';
import {
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  Empty,
  InputNumber,
  Pagination,
  Rate,
  Select,
  Tag,
  useToast,
} from 'linekit';
import { useLanguage, useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

interface Product {
  id: string;
  code: string;
  price: number;
  rating: number;
  category: string;
  isNew?: boolean;
}

const PRODUCTS: Product[] = [
  { id: 'notebook', code: 'A-01', price: 12000, rating: 4.5, category: 'paper', isNew: true },
  { id: 'ruler', code: 'B-02', price: 6500, rating: 4, category: 'tool' },
  { id: 'pen', code: 'C-03', price: 9800, rating: 5, category: 'tool', isNew: true },
  { id: 'gridpad', code: 'A-04', price: 15000, rating: 4.5, category: 'paper' },
  { id: 'tape', code: 'D-05', price: 4200, rating: 3.5, category: 'tool' },
  { id: 'folder', code: 'A-06', price: 8900, rating: 4, category: 'paper' },
  { id: 'stamp', code: 'E-07', price: 21000, rating: 4.5, category: 'desk', isNew: true },
  { id: 'tray', code: 'E-08', price: 34000, rating: 5, category: 'desk' },
];

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  crumbHome: string;
  crumbShop: string;
  appTitle: string;
  appSub: string;
  categories: { value: string; label: string }[];
  sortLabel: string;
  sortOptions: { value: string; label: string }[];
  names: Record<string, string>;
  newBadge: string;
  currency: string;
  detail: string;
  quantity: string;
  decrement: string;
  increment: string;
  rateLabel: string;
  total: string;
  addToCart: string;
  cartTitle: string;
  cartMessage: (name: string, qty: number) => string;
  emptyTitle: string;
  emptyDesc: string;
  resetFilter: string;
  pageLabel: (page: number) => string;
  prevLabel: string;
  nextLabel: string;
  paginationLabel: string;
  breadcrumbLabel: string;
}> = {
  ko: {
    title: '상품 목록',
    en: 'Products',
    lead: 'Tag 필터와 Select 정렬이 실제로 동작하는 상품 목록입니다. 상품을 고르면 아래에 상세와 수량 선택이 나타납니다.',
    crumbHome: '홈',
    crumbShop: '문구',
    appTitle: '제도 문구점',
    appSub: '선으로 그린 도구들',
    categories: [
      { value: 'all', label: '전체' },
      { value: 'paper', label: '종이' },
      { value: 'tool', label: '제도 도구' },
      { value: 'desk', label: '책상 위' },
    ],
    sortLabel: '정렬',
    sortOptions: [
      { value: 'featured', label: '추천순' },
      { value: 'price-asc', label: '가격 낮은순' },
      { value: 'price-desc', label: '가격 높은순' },
      { value: 'rating', label: '평점순' },
    ],
    names: {
      notebook: '점선 노트',
      ruler: '이중선 자 30cm',
      pen: '각진 제도펜',
      gridpad: '모눈 패드',
      tape: '점선 마스킹테이프',
      folder: '실선 폴더',
      stamp: '사각 스탬프',
      tray: '이중선 트레이',
    },
    newBadge: '신상품',
    currency: '원',
    detail: '선택한 상품',
    quantity: '수량',
    decrement: '수량 감소',
    increment: '수량 증가',
    rateLabel: '내 평점',
    total: '합계',
    addToCart: '장바구니 담기',
    cartTitle: '장바구니에 담았습니다',
    cartMessage: (name, qty) => `${name} ${qty}개`,
    emptyTitle: '조건에 맞는 상품이 없습니다',
    emptyDesc: '다른 분류를 선택해 보세요.',
    resetFilter: '전체 보기',
    pageLabel: (page) => `${page} 페이지`,
    prevLabel: '이전 페이지',
    nextLabel: '다음 페이지',
    paginationLabel: '상품 페이지 탐색',
    breadcrumbLabel: '상품 위치',
  },
  en: {
    title: 'Products',
    en: '상품 목록',
    lead: 'A product list where the Tag filters and Select sort actually work. Pick a product to see its detail and quantity picker below.',
    crumbHome: 'Home',
    crumbShop: 'Stationery',
    appTitle: 'Drafting Supply Co.',
    appSub: 'Tools drawn with lines',
    categories: [
      { value: 'all', label: 'All' },
      { value: 'paper', label: 'Paper' },
      { value: 'tool', label: 'Drafting tools' },
      { value: 'desk', label: 'Desktop' },
    ],
    sortLabel: 'Sort',
    sortOptions: [
      { value: 'featured', label: 'Featured' },
      { value: 'price-asc', label: 'Price: low to high' },
      { value: 'price-desc', label: 'Price: high to low' },
      { value: 'rating', label: 'Top rated' },
    ],
    names: {
      notebook: 'Dashed notebook',
      ruler: 'Double-line ruler 30cm',
      pen: 'Sharp drafting pen',
      gridpad: 'Grid pad',
      tape: 'Dashed masking tape',
      folder: 'Solid-line folder',
      stamp: 'Square stamp',
      tray: 'Double-line tray',
    },
    newBadge: 'New',
    currency: ' KRW',
    detail: 'Selected product',
    quantity: 'Quantity',
    decrement: 'Decrease quantity',
    increment: 'Increase quantity',
    rateLabel: 'Your rating',
    total: 'Total',
    addToCart: 'Add to cart',
    cartTitle: 'Added to cart',
    cartMessage: (name, qty) => `${name} × ${qty}`,
    emptyTitle: 'No products match',
    emptyDesc: 'Try another category.',
    resetFilter: 'Show all',
    pageLabel: (page) => `Page ${page}`,
    prevLabel: 'Previous page',
    nextLabel: 'Next page',
    paginationLabel: 'Product pages',
    breadcrumbLabel: 'Product location',
  },
};

const PAGE_SIZE = 6;

export function ProductsExample() {
  const t = useStrings(STRINGS);
  const { lang } = useLanguage();
  const { toast } = useToast();
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState('pen');
  const [quantity, setQuantity] = useState<number | null>(1);
  const locale = lang === 'ko' ? 'ko-KR' : 'en-US';

  const visible = useMemo(() => {
    const filtered = PRODUCTS.filter(
      (product) => category === 'all' || product.category === category
    );
    const sorted = [...filtered];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [category, sort]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selected =
    PRODUCTS.find((product) => product.id === selectedId) ?? PRODUCTS[0]!;
  const qty = quantity ?? 1;

  const formatPrice = (value: number) =>
    `${value.toLocaleString(locale)}${t.currency}`;

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Tag', slug: 'tag' },
        { name: 'Select', slug: 'select' },
        { name: 'Card', slug: 'card' },
        { name: 'Rate', slug: 'rate' },
        { name: 'Badge', slug: 'badge' },
        { name: 'InputNumber', slug: 'input-number' },
        { name: 'Pagination', slug: 'pagination' },
        { name: 'Breadcrumb', slug: 'breadcrumb' },
        { name: 'Empty', slug: 'empty' },
      ]}
    >
      <Breadcrumb
        ariaLabel={t.breadcrumbLabel}
        items={[
          { label: t.crumbHome },
          { label: t.crumbShop, current: true },
        ]}
      />
      <div className="g-ex-appbar" style={{ marginTop: 12 }}>
        <div>
          <h3 className="g-ex-appbar-title">{t.appTitle}</h3>
          <p className="g-ex-appbar-sub">{t.appSub}</p>
        </div>
        <div className="g-ex-spacer">
          <Select
            label={t.sortLabel}
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setPage(1);
            }}
            options={t.sortOptions}
          />
        </div>
      </div>

      <div className="g-ex-stack">
        <div className="g-ex-row">
          {t.categories.map((item) => (
            <Tag
              key={item.value}
              checkable
              checked={category === item.value}
              onCheckedChange={() => {
                setCategory(item.value);
                setPage(1);
              }}
            >
              {item.label}
            </Tag>
          ))}
        </div>

        {pageItems.length === 0 ? (
          <Empty
            title={t.emptyTitle}
            description={t.emptyDesc}
            action={
              <Button
                variant="secondary"
                onClick={() => setCategory('all')}
              >
                {t.resetFilter}
              </Button>
            }
          />
        ) : (
          <div className="g-ex-product-grid">
            {pageItems.map((product) => (
              <Card
                key={product.id}
                variant={product.id === selectedId ? 'double' : 'default'}
              >
                <CardContent>
                  <div className="g-ex-thumb g-ex-hatch" aria-hidden="true">
                    {product.code}
                  </div>
                  <div className="g-ex-row-between">
                    <span className="g-ex-strong">{t.names[product.id]}</span>
                    {product.isNew && (
                      <Badge variant="strong" size="sm">
                        {t.newBadge}
                      </Badge>
                    )}
                  </div>
                  <Rate
                    value={product.rating}
                    allowHalf
                    readOnly
                    size="sm"
                    ariaLabel={`${t.names[product.id]} ${product.rating}`}
                  />
                  <div
                    className="g-ex-row-between"
                    style={{ marginTop: 10 }}
                  >
                    <span className="g-ex-price">
                      {formatPrice(product.price)}
                    </span>
                    <Button
                      size="sm"
                      variant={
                        product.id === selectedId ? 'primary' : 'secondary'
                      }
                      onClick={() => setSelectedId(product.id)}
                    >
                      {t.detail}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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

        <Card variant="dashed">
          <CardContent>
            <div className="g-ex-cols-even">
              <div>
                <p className="g-ex-muted" style={{ margin: '0 0 4px' }}>
                  {t.detail} · {selected.code}
                </p>
                <h4 className="g-ex-appbar-title">{t.names[selected.id]}</h4>
                <p className="g-ex-price" style={{ fontSize: 20 }}>
                  {formatPrice(selected.price)}
                </p>
                <Rate
                  label={t.rateLabel}
                  defaultValue={selected.rating}
                  allowHalf
                />
              </div>
              <div className="g-ex-stack">
                <InputNumber
                  label={t.quantity}
                  min={1}
                  max={99}
                  value={quantity}
                  onValueChange={setQuantity}
                  decrementLabel={t.decrement}
                  incrementLabel={t.increment}
                />
                <div className="g-ex-summary-row is-total">
                  <span>{t.total}</span>
                  <span className="g-ex-price">
                    {formatPrice(selected.price * qty)}
                  </span>
                </div>
                <Button
                  size="lg"
                  onClick={() =>
                    toast({
                      title: t.cartTitle,
                      message: t.cartMessage(t.names[selected.id] ?? '', qty),
                    })
                  }
                >
                  {t.addToCart}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ExampleShell>
  );
}
