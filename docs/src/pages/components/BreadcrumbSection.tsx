import type { MouseEvent } from 'react';
import {
  Breadcrumb,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  trail: string[];
  ariaLabel: string;
  separatorNote: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '현재 위치까지의 경로입니다. 상위 항목은 링크(a)이고, 마지막 항목은 채움이 아닌 선으로 표시되며 aria-current="page"를 노출합니다. href 없이 onClick만 주면 버튼으로 렌더링되어 SPA 라우팅에 쓸 수 있습니다.',
    trail: ['홈', '프로젝트', '도면', '평면도'],
    ariaLabel: 'breadcrumb',
    separatorNote: 'separator=">"',
    props: [
      ['items', 'BreadcrumbItem[]', '—', '{ label, href?, onClick?, current?, key? } 배열'],
      ['items[].href / onClick', 'string / MouseEventHandler', '—', 'href면 a, onClick만이면 button으로 렌더링'],
      ['items[].current', 'boolean', '마지막 항목', '현재 페이지 표시. 없으면 마지막 항목이 현재 페이지'],
      ['separator', 'ReactNode', "'/'", '항목 사이 구분자 (aria-hidden)'],
      ['ariaLabel', 'string', "'breadcrumb'", 'nav 랜드마크의 접근성 라벨'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'The trail to the current location. Ancestors are links (a); the last item is marked with a line, not a fill, and exposes aria-current="page". With only onClick and no href it renders as a button for SPA routing.',
    trail: ['Home', 'Projects', 'Drawings', 'Floor plan'],
    ariaLabel: 'breadcrumb',
    separatorNote: 'separator=">"',
    props: [
      ['items', 'BreadcrumbItem[]', '—', 'Array of { label, href?, onClick?, current?, key? }'],
      ['items[].href / onClick', 'string / MouseEventHandler', '—', 'Renders an a with href, a button with only onClick'],
      ['items[].current', 'boolean', 'last item', 'Marks the current page; defaults to the last item'],
      ['separator', 'ReactNode', "'/'", 'Separator between items (aria-hidden)'],
      ['ariaLabel', 'string', "'breadcrumb'", 'Accessible name of the nav landmark'],
    ],
  },
};

export function BreadcrumbSection() {
  const t = useStrings(STRINGS);
  const items = t.trail.map((label, index) => ({
    label,
    href: index < t.trail.length - 1 ? '#' : undefined,
    onClick:
      index < t.trail.length - 1
        ? (e: MouseEvent<HTMLElement>) => e.preventDefault()
        : undefined,
  }));
  return (
    <Section
      id="breadcrumb"
      no="25"
      title="Breadcrumb"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Breadcrumb items={items} ariaLabel={t.ariaLabel} />
          <p className="g-note">{t.separatorNote}</p>
          <Breadcrumb items={items} separator=">" ariaLabel={t.ariaLabel} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Breadcrumb } from 'linekit';

<Breadcrumb
  items={[
    { label: '홈', href: '/' },
    { label: '프로젝트', href: '/projects' },
    { label: '도면', onClick: () => navigate('/drawings') },
    { label: '평면도' },
  ]}
/>
<Breadcrumb items={items} separator=">" ariaLabel="breadcrumb" />`,
        en: `import { Breadcrumb } from 'linekit';

<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Drawings', onClick: () => navigate('/drawings') },
    { label: 'Floor plan' },
  ]}
/>
<Breadcrumb items={items} separator=">" ariaLabel="breadcrumb" />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
