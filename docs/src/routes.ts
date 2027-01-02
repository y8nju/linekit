import type { Localized } from './i18n';

export interface GuideRoute {
  /** Route path relative to the router basename (/linekit). */
  path: string;
  /** Legacy hash-anchor id, kept for old #button style links. */
  id: string;
  label: Localized<string>;
  title: Localized<string>;
}

export interface GuideGroup {
  title: Localized<string>;
  items: GuideRoute[];
}

const component = (id: string, label: string): GuideRoute => ({
  path: `/components/${id}`,
  id,
  label: { ko: label, en: label },
  title: { ko: `linekit - ${label}`, en: `linekit - ${label}` },
});

const example = (id: string, ko: string, en: string): GuideRoute => ({
  path: `/examples/${id}`,
  id: `example-${id}`,
  label: { ko, en },
  title: { ko: `linekit - ${ko}`, en: `linekit - ${en}` },
});

export const NAV: GuideGroup[] = [
  {
    title: { ko: '가이드', en: 'Guide' },
    items: [
      {
        path: '/',
        id: 'home',
        label: { ko: '홈', en: 'Home' },
        title: {
          ko: 'linekit - 화이트 + 레드 선 디자인 시스템',
          en: 'linekit - White + Red Line Design System',
        },
      },
      {
        path: '/getting-started',
        id: 'getting-started',
        label: { ko: '시작하기', en: 'Getting Started' },
        title: { ko: 'linekit - 시작하기', en: 'linekit - Getting Started' },
      },
      {
        path: '/principles',
        id: 'principles',
        label: { ko: '디자인 원칙', en: 'Design Principles' },
        title: { ko: 'linekit - 디자인 원칙', en: 'linekit - Design Principles' },
      },
      {
        path: '/tokens',
        id: 'tokens',
        label: { ko: '디자인 토큰', en: 'Design Tokens' },
        title: { ko: 'linekit - 디자인 토큰', en: 'linekit - Design Tokens' },
      },
      {
        path: '/accessibility',
        id: 'accessibility',
        label: { ko: '접근성', en: 'Accessibility' },
        title: { ko: 'linekit - 접근성', en: 'linekit - Accessibility' },
      },
      {
        path: '/icons',
        id: 'icons',
        label: { ko: '아이콘', en: 'Icons' },
        title: { ko: 'linekit - 아이콘', en: 'linekit - Icons' },
      },
    ],
  },
  {
    title: { ko: '예시', en: 'Examples' },
    items: [
      {
        path: '/examples',
        id: 'examples',
        label: { ko: '한눈에 보기', en: 'Overview' },
        title: { ko: 'linekit - 예시', en: 'linekit - Examples' },
      },
      example('dashboard', '대시보드', 'Dashboard'),
      example('login', '로그인', 'Login'),
      example('settings', '설정', 'Settings'),
      example('products', '상품 목록', 'Products'),
      example('board', '게시판', 'Board'),
      example('checkout', '주문·결제', 'Checkout'),
      example('theme-playground', '테마 플레이그라운드', 'Theme Playground'),
    ],
  },
  {
    title: { ko: '컴포넌트', en: 'Components' },
    items: [
      component('button', 'Button'),
      component('card', 'Card'),
      component('badge', 'Badge'),
      component('input', 'Input'),
      component('select', 'Select'),
      component('textarea', 'Textarea'),
      component('checkbox', 'Checkbox'),
      component('switch', 'Switch'),
      component('radio-group', 'RadioGroup'),
      component('tabs', 'Tabs'),
      component('table', 'Table'),
      component('modal', 'Modal'),
      component('toast', 'Toast'),
      component('alert', 'Alert'),
      component('tooltip', 'Tooltip'),
      component('pagination', 'Pagination'),
      component('divider', 'Divider'),
      component('skeleton', 'Skeleton'),
      component('accordion', 'Accordion'),
      component('breadcrumb', 'Breadcrumb'),
      component('progress', 'Progress'),
      component('spinner', 'Spinner'),
      component('drawer', 'Drawer'),
      component('dropdown-menu', 'DropdownMenu'),
      component('popover', 'Popover'),
      component('slider', 'Slider'),
      component('avatar', 'Avatar'),
      component('empty', 'Empty'),
      component('input-number', 'InputNumber'),
      component('kbd', 'Kbd'),
      component('rate', 'Rate'),
      component('segmented', 'Segmented'),
      component('statistic', 'Statistic'),
      component('steps', 'Steps'),
      component('tag', 'Tag'),
      component('timeline', 'Timeline'),
    ],
  },
];

export const ALL_ROUTES: GuideRoute[] = NAV.flatMap((group) => group.items);

export function routeByPath(pathname: string): GuideRoute | undefined {
  return ALL_ROUTES.find((route) => route.path === pathname);
}

export function routeByLegacyId(id: string): GuideRoute | undefined {
  return ALL_ROUTES.find((route) => route.id === id);
}
