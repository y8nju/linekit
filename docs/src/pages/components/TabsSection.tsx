import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function TabsSection() {
  return (
    <Section
      id="tabs"
      no="15"
      title="Tabs"
      en="Component"
      lead={
        <>
          방향키(<span className="g-kbd">←</span>{' '}
          <span className="g-kbd">→</span> <span className="g-kbd">Home</span>{' '}
          <span className="g-kbd">End</span>) 내비게이션과 roving tabindex를
          지원합니다. 초기값이 없어도 첫 번째 탭으로 키보드 진입이 가능합니다.
        </>
      }
    >
      <Demo>
        <div className="g-stack">
          {(['default', 'underline', 'dashed'] as const).map((variant) => (
            <Tabs key={variant} defaultValue="a" variant={variant}>
              <TabsList>
                <TabsTrigger value="a">{variant} · 목록</TabsTrigger>
                <TabsTrigger value="b">상세</TabsTrigger>
                <TabsTrigger value="c" disabled>
                  비활성
                </TabsTrigger>
              </TabsList>
              <TabsContent value="a">
                <p style={{ margin: '12px 0 0' }}>목록 패널 ({variant})</p>
              </TabsContent>
              <TabsContent value="b">
                <p style={{ margin: '12px 0 0' }}>상세 패널 ({variant})</p>
              </TabsContent>
            </Tabs>
          ))}
        </div>
      </Demo>
      <Code>{`import { Tabs, TabsList, TabsTrigger, TabsContent } from 'linekit';

<Tabs defaultValue="list" variant="underline">
  <TabsList>
    <TabsTrigger value="list">목록</TabsTrigger>
    <TabsTrigger value="detail">상세</TabsTrigger>
  </TabsList>
  <TabsContent value="list">…</TabsContent>
  <TabsContent value="detail">…</TabsContent>
</Tabs>`}</Code>
      <PropsTable
        rows={[
          ['value / defaultValue', 'string', "''", '제어 / 비제어 선택 탭'],
          ['onValueChange', '(value: string) => void', '—', '탭 변경 콜백'],
          ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Tabs 또는 TabsList에서 지정'],
          ['TabsTrigger value', 'string (필수)', '—', '탭 식별자'],
          ['TabsContent forceMount', 'boolean', 'false', '비선택 패널도 마운트 유지 (hidden 처리)'],
        ]}
      />
    </Section>
  );
}
