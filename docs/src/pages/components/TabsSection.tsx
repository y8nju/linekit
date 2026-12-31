import { type ReactNode } from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: ReactNode;
  listTab: string;
  detailTab: string;
  disabledTab: string;
  listPanel: string;
  detailPanel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: (
      <>
        방향키(<span className="g-kbd">←</span>{' '}
        <span className="g-kbd">→</span> <span className="g-kbd">Home</span>{' '}
        <span className="g-kbd">End</span>) 내비게이션과 roving tabindex를
        지원합니다. 초기값이 없어도 첫 번째 탭으로 키보드 진입이 가능합니다.
      </>
    ),
    listTab: '목록',
    detailTab: '상세',
    disabledTab: '비활성',
    listPanel: '목록 패널',
    detailPanel: '상세 패널',
    props: [
      ['value / defaultValue', 'string', "''", '제어 / 비제어 선택 탭'],
      ['onValueChange', '(value: string) => void', '—', '탭 변경 콜백'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Tabs 또는 TabsList에서 지정'],
      ['TabsTrigger value', 'string (필수)', '—', '탭 식별자'],
      ['TabsContent forceMount', 'boolean', 'false', '비선택 패널도 마운트 유지 (hidden 처리)'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: (
      <>
        Supports arrow-key (<span className="g-kbd">←</span>{' '}
        <span className="g-kbd">→</span> <span className="g-kbd">Home</span>{' '}
        <span className="g-kbd">End</span>) navigation with a roving tabindex.
        Even without an initial value, the first tab stays reachable by keyboard.
      </>
    ),
    listTab: 'List',
    detailTab: 'Detail',
    disabledTab: 'Disabled',
    listPanel: 'List panel',
    detailPanel: 'Detail panel',
    props: [
      ['value / defaultValue', 'string', "''", 'Selected tab, controlled / uncontrolled'],
      ['onValueChange', '(value: string) => void', '—', 'Callback when the tab changes'],
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Set on Tabs or TabsList'],
      ['TabsTrigger value', 'string (required)', '—', 'Tab identifier'],
      ['TabsContent forceMount', 'boolean', 'false', 'Keep unselected panels mounted (hidden)'],
    ],
  },
};

export function TabsSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="tabs"
      no="15"
      title="Tabs"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          {(['default', 'underline', 'dashed'] as const).map((variant) => (
            <Tabs key={variant} defaultValue="a" variant={variant}>
              <TabsList>
                <TabsTrigger value="a">{variant} · {t.listTab}</TabsTrigger>
                <TabsTrigger value="b">{t.detailTab}</TabsTrigger>
                <TabsTrigger value="c" disabled>
                  {t.disabledTab}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="a">
                <p style={{ margin: '12px 0 0' }}>{t.listPanel} ({variant})</p>
              </TabsContent>
              <TabsContent value="b">
                <p style={{ margin: '12px 0 0' }}>{t.detailPanel} ({variant})</p>
              </TabsContent>
            </Tabs>
          ))}
        </div>
      </Demo>
      <Code>{{
        ko: `import { Tabs, TabsList, TabsTrigger, TabsContent } from 'linekit';

<Tabs defaultValue="list" variant="underline">
  <TabsList>
    <TabsTrigger value="list">목록</TabsTrigger>
    <TabsTrigger value="detail">상세</TabsTrigger>
  </TabsList>
  <TabsContent value="list">…</TabsContent>
  <TabsContent value="detail">…</TabsContent>
</Tabs>`,
        en: `import { Tabs, TabsList, TabsTrigger, TabsContent } from 'linekit';

<Tabs defaultValue="list" variant="underline">
  <TabsList>
    <TabsTrigger value="list">List</TabsTrigger>
    <TabsTrigger value="detail">Detail</TabsTrigger>
  </TabsList>
  <TabsContent value="list">…</TabsContent>
  <TabsContent value="detail">…</TabsContent>
</Tabs>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
