export interface GuideRoute {
  /** Route path relative to the router basename (/linekit). */
  path: string;
  /** Legacy hash-anchor id, kept for old #button style links. */
  id: string;
  label: string;
  title: string;
}

export interface GuideGroup {
  title: string;
  items: GuideRoute[];
}

const component = (id: string, label: string): GuideRoute => ({
  path: `/components/${id}`,
  id,
  label,
  title: `${label} — linekit`,
});

export const NAV: GuideGroup[] = [
  {
    title: 'Guide',
    items: [
      { path: '/', id: 'home', label: '홈', title: 'linekit — White + Red Line Design System' },
      { path: '/getting-started', id: 'getting-started', label: '시작하기', title: '시작하기 — linekit' },
      { path: '/principles', id: 'principles', label: '디자인 원칙', title: '디자인 원칙 — linekit' },
      { path: '/tokens', id: 'tokens', label: '디자인 토큰', title: '디자인 토큰 — linekit' },
      { path: '/accessibility', id: 'accessibility', label: '접근성', title: '접근성 — linekit' },
    ],
  },
  {
    title: 'Components',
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
