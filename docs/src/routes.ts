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
  title: { ko: `${label} — linekit`, en: `${label} — linekit` },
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
          ko: 'linekit — White + Red Line Design System',
          en: 'linekit — White + Red Line Design System',
        },
      },
      {
        path: '/getting-started',
        id: 'getting-started',
        label: { ko: '시작하기', en: 'Getting Started' },
        title: { ko: '시작하기 — linekit', en: 'Getting Started — linekit' },
      },
      {
        path: '/principles',
        id: 'principles',
        label: { ko: '디자인 원칙', en: 'Design Principles' },
        title: { ko: '디자인 원칙 — linekit', en: 'Design Principles — linekit' },
      },
      {
        path: '/tokens',
        id: 'tokens',
        label: { ko: '디자인 토큰', en: 'Design Tokens' },
        title: { ko: '디자인 토큰 — linekit', en: 'Design Tokens — linekit' },
      },
      {
        path: '/accessibility',
        id: 'accessibility',
        label: { ko: '접근성', en: 'Accessibility' },
        title: { ko: '접근성 — linekit', en: 'Accessibility — linekit' },
      },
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
