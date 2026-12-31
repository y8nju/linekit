import { useState } from 'react';
import {
  Alert,
  Button,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  variantDescription: string;
  dismissibleTitle: string;
  dismissibleDescription: string;
  showAgain: string;
  closeLabel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '페이지 안에 고정되는 인라인 알림입니다. 긴급도는 색이 아니라 선의 종류로 표현합니다. strong/double은 role="alert", 나머지는 role="status"로 공지되며 role="note"로 정적 주석으로도 쓸 수 있습니다.',
    variantDescription: '선의 종류만으로 위계를 만드는 알림입니다.',
    dismissibleTitle: '닫을 수 있는 알림',
    dismissibleDescription: 'dismissible이면 닫기 버튼이 생기고, 닫으면 스스로 사라집니다.',
    showAgain: '알림 다시 보기',
    closeLabel: '알림 닫기',
    props: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
      ['title / description', 'ReactNode', '—', '제목·본문. description이 없으면 children 사용'],
      ['icon', 'ReactNode', '—', '왼쪽 아이콘 슬롯 (장식, aria-hidden)'],
      ['dismissible / onClose', 'boolean / () => void', 'false', '닫기 버튼 표시, 닫을 때 콜백'],
      ['closeLabel', 'string', "'알림 닫기'", '닫기 버튼 aria-label'],
      ['role', "'alert' | 'status' | 'note'", 'variant 따라 자동', '라이브 영역 의미. note는 공지 없음'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'An inline alert fixed within the page. Urgency is expressed by line style, not color. strong/double announce with role="alert", the rest with role="status", and role="note" works as a static annotation.',
    variantDescription: 'An alert whose hierarchy comes from line style alone.',
    dismissibleTitle: 'Dismissible alert',
    dismissibleDescription: 'With dismissible, a close button appears and the alert removes itself when closed.',
    showAgain: 'Show the alert again',
    closeLabel: 'Dismiss alert',
    props: [
      ['variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", 'Line style. strong/double announce urgently'],
      ['title / description', 'ReactNode', '—', 'Title and body. Falls back to children without a description'],
      ['icon', 'ReactNode', '—', 'Left icon slot (decorative, aria-hidden)'],
      ['dismissible / onClose', 'boolean / () => void', 'false', 'Show a close button; callback when closed'],
      ['closeLabel', 'string', "'Dismiss alert'", 'aria-label for the close button'],
      ['role', "'alert' | 'status' | 'note'", 'automatic by variant', 'Live-region semantics. note is not announced'],
    ],
  },
};

export function AlertSection() {
  const t = useStrings(STRINGS);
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
      no="19"
      title="Alert"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          {variants.map((variant) => (
            <Alert
              key={variant}
              variant={variant}
              icon={icon}
              title={`variant="${variant}"`}
              description={t.variantDescription}
            />
          ))}
          {showDismissible ? (
            <Alert
              title={t.dismissibleTitle}
              description={t.dismissibleDescription}
              dismissible
              closeLabel={t.closeLabel}
              onClose={() => setShowDismissible(false)}
            />
          ) : (
            <Button variant="dashed" onClick={() => setShowDismissible(true)}>
              {t.showAgain}
            </Button>
          )}
        </div>
      </Demo>
      <Code>{{
        ko: `import { Alert } from 'linekit';

<Alert title="공지" description="도면이 갱신되었습니다." />
<Alert variant="double" title="긴급" dismissible onClose={...}>
  본문은 children으로도 넣을 수 있습니다.
</Alert>`,
        en: `import { Alert } from 'linekit';

<Alert title="Notice" description="The drawing has been updated." />
<Alert variant="double" title="Urgent" dismissible onClose={...}>
  The body can also be passed as children.
</Alert>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
