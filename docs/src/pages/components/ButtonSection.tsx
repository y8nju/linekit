import { useState } from 'react';
import {
  Button,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  addLabel: string;
  processing: string;
  loadingDemo: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '채움 없이 선의 굵기와 종류만으로 위계를 표현합니다. primary는 2px 직선, ghost는 무테에서 호버 시 점선이 나타납니다.',
    addLabel: '추가',
    processing: '처리 중',
    loadingDemo: 'loading 데모',
    rows: [
      ['variant', "'primary' | 'secondary' | 'dashed' | 'double' | 'ghost'", "'primary'", '선의 종류·굵기로 표현하는 위계'],
      ['size', "'sm' | 'md' | 'lg' | 'icon'", "'md'", '크기. icon은 정사각형'],
      ['fullWidth', 'boolean', 'false', '부모 너비를 가득 채움'],
      ['loading', 'boolean', 'false', '사각 라인 스피너 표시 + 비활성 + aria-busy'],
      ['...rest', 'ButtonHTMLAttributes', '—', 'type 기본값은 "button"'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'Hierarchy comes from line weight and style alone, with no fills. primary uses a 2px solid line; ghost has no border until a dashed line appears on hover.',
    addLabel: 'Add',
    processing: 'Processing',
    loadingDemo: 'loading demo',
    rows: [
      ['variant', "'primary' | 'secondary' | 'dashed' | 'double' | 'ghost'", "'primary'", 'Hierarchy expressed through line style and weight'],
      ['size', "'sm' | 'md' | 'lg' | 'icon'", "'md'", 'Size. icon is square'],
      ['fullWidth', 'boolean', 'false', 'Fills the full width of the parent'],
      ['loading', 'boolean', 'false', 'Shows a square line spinner, disables the button, and sets aria-busy'],
      ['...rest', 'ButtonHTMLAttributes', '—', 'type defaults to "button"'],
    ],
  },
};

export function ButtonSection() {
  const t = useStrings(STRINGS);
  const [loading, setLoading] = useState(false);
  return (
    <Section
      id="button"
      no="06"
      title="Button"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Button variant="primary">primary</Button>
            <Button variant="secondary">secondary</Button>
            <Button variant="dashed">dashed</Button>
            <Button variant="double">double</Button>
            <Button variant="ghost">ghost</Button>
          </div>
          <div className="g-row">
            <Button size="sm">sm</Button>
            <Button size="md">md</Button>
            <Button size="lg">lg</Button>
            <Button size="icon" aria-label={t.addLabel}>+</Button>
            <Button disabled>disabled</Button>
            <Button
              loading={loading}
              onClick={() => {
                setLoading(true);
                window.setTimeout(() => setLoading(false), 1600);
              }}
            >
              {loading ? t.processing : t.loadingDemo}
            </Button>
          </div>
          <Button variant="dashed" fullWidth>
            fullWidth
          </Button>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Button } from 'linekit';

<Button variant="primary">저장</Button>
<Button variant="dashed" size="sm">임시 저장</Button>
<Button loading>처리 중</Button>
<Button variant="ghost" fullWidth>전체 너비</Button>`,
        en: `import { Button } from 'linekit';

<Button variant="primary">Save</Button>
<Button variant="dashed" size="sm">Save draft</Button>
<Button loading>Processing</Button>
<Button variant="ghost" fullWidth>Full width</Button>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
