import { Link } from 'react-router-dom';
import { Tag } from 'linekit';
import { useStrings, type Localized } from '../../i18n';

interface ExampleMeta {
  slug: string;
  code: string;
  title: string;
  description: string;
  components: string[];
}

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  open: string;
  examples: ExampleMeta[];
}> = {
  ko: {
    title: '예시',
    en: 'Examples',
    lead: 'linekit 컴포넌트만으로 조립한 실제 화면들입니다. 각 예시는 그대로 동작하니 눌러 보고, 사용한 컴포넌트 목록에서 문서로 이동할 수 있습니다.',
    open: '열기',
    examples: [
      {
        slug: 'dashboard',
        code: 'EX-01',
        title: '대시보드',
        description: '기간 전환에 따라 지표·차트·목표 진행률이 함께 바뀌는 운영 화면',
        components: ['Statistic', 'Segmented', 'Progress', 'Table'],
      },
      {
        slug: 'login',
        code: 'EX-02',
        title: '로그인',
        description: '로그인/회원가입 탭 전환과 필드 오류 표시가 있는 인증 화면',
        components: ['Tabs', 'Input', 'Checkbox', 'Alert'],
      },
      {
        slug: 'settings',
        code: 'EX-03',
        title: '설정',
        description: '프로필·알림·화면 표시를 한곳에서 관리하는 설정 화면',
        components: ['Switch', 'Select', 'Slider', 'RadioGroup'],
      },
      {
        slug: 'products',
        code: 'EX-04',
        title: '상품 목록',
        description: '분류 필터와 정렬, 상품 상세와 수량 선택까지 이어지는 쇼핑 화면',
        components: ['Tag', 'Card', 'Rate', 'InputNumber'],
      },
      {
        slug: 'board',
        code: 'EX-05',
        title: '게시판',
        description: '검색·분류 필터·페이지 이동과 글쓰기 모달이 있는 목록 화면',
        components: ['Table', 'DropdownMenu', 'Pagination', 'Modal'],
      },
      {
        slug: 'checkout',
        code: 'EX-06',
        title: '주문·결제',
        description: '배송 정보부터 결제, 배송 추적까지 단계별로 진행하는 주문 화면',
        components: ['Steps', 'RadioGroup', 'Timeline', 'Alert'],
      },
      {
        slug: 'theme-playground',
        code: 'EX-07',
        title: '테마 플레이그라운드',
        description: '액센트 컬러와 다크 모드를 골라 미리보고 --lk-accent-rgb 스니펫을 복사하는 화면',
        components: ['LkTheme', 'Button', 'Segmented', 'Card'],
      },
    ],
  },
  en: {
    title: 'Examples',
    en: '예시',
    lead: 'Real screens assembled from linekit components alone. Every example is live — try the controls, and jump to each component’s docs from its list.',
    open: 'Open',
    examples: [
      {
        slug: 'dashboard',
        code: 'EX-01',
        title: 'Dashboard',
        description: 'Operations screen where stats, chart, and goal progress follow the period switch',
        components: ['Statistic', 'Segmented', 'Progress', 'Table'],
      },
      {
        slug: 'login',
        code: 'EX-02',
        title: 'Login',
        description: 'Auth screen with sign-in/sign-up tabs and inline field errors',
        components: ['Tabs', 'Input', 'Checkbox', 'Alert'],
      },
      {
        slug: 'settings',
        code: 'EX-03',
        title: 'Settings',
        description: 'Profile, notifications, and display preferences in one place',
        components: ['Switch', 'Select', 'Slider', 'RadioGroup'],
      },
      {
        slug: 'products',
        code: 'EX-04',
        title: 'Products',
        description: 'Shopping screen with category filters, sorting, detail, and quantity',
        components: ['Tag', 'Card', 'Rate', 'InputNumber'],
      },
      {
        slug: 'board',
        code: 'EX-05',
        title: 'Board',
        description: 'List screen with search, category filters, paging, and a write modal',
        components: ['Table', 'DropdownMenu', 'Pagination', 'Modal'],
      },
      {
        slug: 'checkout',
        code: 'EX-06',
        title: 'Checkout',
        description: 'Step-by-step order flow from shipping to payment and delivery tracking',
        components: ['Steps', 'RadioGroup', 'Timeline', 'Alert'],
      },
      {
        slug: 'theme-playground',
        code: 'EX-07',
        title: 'Theme Playground',
        description: 'Pick an accent color and dark mode, preview live, and copy the --lk-accent-rgb snippet',
        components: ['LkTheme', 'Button', 'Segmented', 'Card'],
      },
    ],
  },
};

export function ExamplesIndex() {
  const t = useStrings(STRINGS);
  return (
    <section className="g-section" aria-labelledby="examples-title">
      <div className="g-section-head">
        <span className="g-section-no">EX</span>
        <h2 id="examples-title">{t.title}</h2>
        <span className="g-section-en">{t.en}</span>
      </div>
      <p className="g-lead">{t.lead}</p>
      <div className="g-tile-grid">
        {t.examples.map((example) => (
          <div className="g-tile" key={example.slug}>
            <Link
              className="g-tile-head"
              to={`/examples/${example.slug}`}
              aria-label={`${example.title} — ${t.open}`}
            >
              <span className="g-tile-no">{example.code}</span>
              <span className="g-tile-name">{example.title}</span>
              <span className="g-tile-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <div className="g-tile-body">
              <div className="g-ex-thumb g-ex-hatch" aria-hidden="true">
                {example.code}
              </div>
              <p className="g-tile-text" style={{ marginTop: 0 }}>
                {example.description}
              </p>
              <div className="g-ex-row" style={{ marginTop: 12 }}>
                {example.components.map((name) => (
                  <Tag key={name} size="sm" variant="dashed">
                    {name}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
