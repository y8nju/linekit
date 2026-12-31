import { useState } from 'react';
import {
  Alert,
  Button,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function AlertSection() {
  const [showDismissible, setShowDismissible] = useState(true);
  const variants = ['default', 'strong', 'dashed', 'soft', 'double'] as const;
  const icon = (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
      <rect x="2.5" y="2.5" width="11" height="11" />
      <path d="M8 5v4M8 11.5v.01" />
    </svg>
  );
  return (
    <Section
      id="alert"
      no="18"
      title="Alert"
      en="Component"
      lead="페이지 안에 고정되는 인라인 알림입니다. 긴급도는 색이 아니라 선의 종류로 표현합니다. strong/double은 role=&quot;alert&quot;, 나머지는 role=&quot;status&quot;로 공지되며 role=&quot;note&quot;로 정적 주석으로도 쓸 수 있습니다."
    >
      <Demo>
        <div className="g-stack">
          {variants.map((variant) => (
            <Alert
              key={variant}
              variant={variant}
              icon={icon}
              title={`variant="${variant}"`}
              description="선의 종류만으로 위계를 만드는 알림입니다."
            />
          ))}
          {showDismissible ? (
            <Alert
              title="닫을 수 있는 알림"
              description="dismissible이면 닫기 버튼이 생기고, 닫으면 스스로 사라집니다."
              dismissible
              onClose={() => setShowDismissible(false)}
            />
          ) : (
            <Button variant="dashed" onClick={() => setShowDismissible(true)}>
              알림 다시 보기
            </Button>
          )}
        </div>
      </Demo>
      <Code>{`import { Alert } from 'linekit';

<Alert title="공지" description="도면이 갱신되었습니다." />
<Alert variant="double" title="긴급" dismissible onClose={...}>
  본문은 children으로도 넣을 수 있습니다.
</Alert>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
          ['title / description', 'ReactNode', '—', '제목·본문. description이 없으면 children 사용'],
          ['icon', 'ReactNode', '—', '왼쪽 아이콘 슬롯 (장식, aria-hidden)'],
          ['dismissible / onClose', 'boolean / () => void', 'false', '닫기 버튼 표시, 닫을 때 콜백'],
          ['role', "'alert' | 'status' | 'note'", 'variant 따라 자동', '라이브 영역 의미. note는 공지 없음'],
        ]}
      />
    </Section>
  );
}
