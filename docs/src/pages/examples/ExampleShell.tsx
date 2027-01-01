import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb, Tag } from 'linekit';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  examples: string;
  usedComponents: string;
  breadcrumbLabel: string;
}> = {
  ko: {
    examples: '예시',
    usedComponents: '사용한 컴포넌트',
    breadcrumbLabel: '예시 위치',
  },
  en: {
    examples: 'Examples',
    usedComponents: 'Components used',
    breadcrumbLabel: 'Example location',
  },
};

export interface UsedComponent {
  name: string;
  slug: string;
}

/**
 * Shared frame for every example page: breadcrumb, title, lead, the list of
 * components the screen is built from (each linking to its docs page), and
 * the example itself inside a sharp double-framed canvas that reads as a
 * real app screen.
 */
export function ExampleShell({
  title,
  en,
  lead,
  components,
  children,
}: {
  title: string;
  en: string;
  lead: string;
  components: UsedComponent[];
  children: ReactNode;
}) {
  const t = useStrings(STRINGS);
  const navigate = useNavigate();
  return (
    <section className="g-section" aria-labelledby="example-title">
      <Breadcrumb
        ariaLabel={t.breadcrumbLabel}
        items={[
          { label: t.examples, onClick: () => navigate('/examples') },
          { label: title, current: true },
        ]}
      />
      <div className="g-section-head g-ex-head">
        <h2 id="example-title">{title}</h2>
        <span className="g-section-en">{en}</span>
      </div>
      <p className="g-lead">{lead}</p>
      <div className="g-ex-used">
        <span className="g-ex-used-label">{t.usedComponents}</span>
        {components.map((component) => (
          <Link
            key={component.slug}
            to={`/components/${component.slug}`}
            className="g-ex-used-link"
          >
            <Tag size="sm">{component.name}</Tag>
          </Link>
        ))}
      </div>
      <div className="g-ex-canvas">{children}</div>
    </section>
  );
}
