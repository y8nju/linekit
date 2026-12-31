import {
  Button,
  Divider,
  Toast,
  useToast,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  standaloneLabel: string;
  lead: string;
  toastButton: string;
  toastMessage: string;
  persistentTitle: string;
  persistentMessage: string;
  standaloneTitle: string;
  standaloneMessage: string;
  urgentTitle: string;
  urgentMessage: string;
  closeLabel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    standaloneLabel: '단독 사용',
    lead: 'ToastProvider와 useToast 훅으로 띄우는 알림입니다. 상시 라이브 영역이 스크린리더에 알리고, 호버·포커스 중에는 자동 닫힘 타이머가 멈춥니다. strong/double 변형은 assertive로 공지됩니다.',
    toastButton: '토스트',
    toastMessage: '토스트 메시지입니다.',
    persistentTitle: '지속 토스트',
    persistentMessage: 'duration: 0이면 자동으로 닫히지 않습니다.',
    standaloneTitle: '단독 Toast',
    standaloneMessage: 'Provider 없이 직접 렌더링한 모습입니다.',
    urgentTitle: '긴급',
    urgentMessage: 'double 변형은 assertive로 공지됩니다.',
    closeLabel: '알림 닫기',
    props: [
      ['ToastProvider position', "'bottom-center' | 'bottom-right' | 'top-center' | 'top-right'", "'bottom-center'", '토스트 위치'],
      ['ToastProvider defaultDuration', 'number', '3200', '기본 자동 닫힘 시간(ms)'],
      ['ToastProvider maxToasts', 'number', '4', '동시 표시 최대 개수'],
      ['ToastProvider closeLabel', 'string', "'알림 닫기'", '닫기 버튼 기본 aria-label'],
      ['toast(options | string)', '(ToastOptions | string) => string', '—', '토스트 id 반환. dismiss(id) / clear() 제공'],
      ['options.variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
      ['options.duration', 'number', '3200', '0이면 지속. 호버·포커스 시 타이머 정지'],
      ['options.title / message / action', 'ReactNode', '—', '제목·본문·액션 슬롯'],
      ['options.closeLabel', 'string', 'Provider 값', '이 토스트만 닫기 버튼 aria-label 재정의'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    standaloneLabel: 'Standalone',
    lead: 'Notifications raised through ToastProvider and the useToast hook. A persistent live region announces them to screen readers, and the auto-dismiss timer pauses on hover or focus. The strong/double variants are announced assertively.',
    toastButton: 'toast',
    toastMessage: 'This is a toast message.',
    persistentTitle: 'Persistent toast',
    persistentMessage: 'With duration: 0 it never closes on its own.',
    standaloneTitle: 'Standalone Toast',
    standaloneMessage: 'Rendered directly, without a Provider.',
    urgentTitle: 'Urgent',
    urgentMessage: 'The double variant is announced assertively.',
    closeLabel: 'Dismiss notification',
    props: [
      ['ToastProvider position', "'bottom-center' | 'bottom-right' | 'top-center' | 'top-right'", "'bottom-center'", 'Toast position'],
      ['ToastProvider defaultDuration', 'number', '3200', 'Default auto-dismiss time (ms)'],
      ['ToastProvider maxToasts', 'number', '4', 'Maximum number shown at once'],
      ['ToastProvider closeLabel', 'string', "'Dismiss notification'", 'Default aria-label for close buttons'],
      ['toast(options | string)', '(ToastOptions | string) => string', '—', 'Returns the toast id. dismiss(id) / clear() are also provided'],
      ['options.variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", 'Line style. strong/double announce urgently'],
      ['options.duration', 'number', '3200', '0 persists. Timer pauses on hover/focus'],
      ['options.title / message / action', 'ReactNode', '—', 'Title, body, and action slots'],
      ['options.closeLabel', 'string', 'Provider value', 'Override the close-button aria-label for this toast only'],
    ],
  },
};

export function ToastSection() {
  const t = useStrings(STRINGS);
  const { toast } = useToast();
  const variants = ['default', 'strong', 'dashed', 'soft', 'double'] as const;
  return (
    <Section
      id="toast"
      no="18"
      title="Toast"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            {variants.map((variant) => (
              <Button
                key={variant}
                variant="secondary"
                onClick={() =>
                  toast({
                    title: `variant="${variant}"`,
                    message: t.toastMessage,
                    variant,
                    closeLabel: t.closeLabel,
                  })
                }
              >
                {variant} {t.toastButton}
              </Button>
            ))}
            <Button
              variant="dashed"
              onClick={() =>
                toast({
                  title: t.persistentTitle,
                  message: t.persistentMessage,
                  duration: 0,
                  closeLabel: t.closeLabel,
                })
              }
            >
              duration 0
            </Button>
          </div>
          <Divider variant="dashed" label={t.standaloneLabel} />
          <div className="g-stack" style={{ maxWidth: 420 }}>
            <Toast title={t.standaloneTitle} message={t.standaloneMessage} closeLabel={t.closeLabel} />
            <Toast variant="double" title={t.urgentTitle} message={t.urgentMessage} closeLabel={t.closeLabel} />
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { ToastProvider, useToast } from 'linekit';

// 앱 루트
<ToastProvider position="bottom-right">
  <App />
</ToastProvider>

// 사용처
const { toast } = useToast();
toast({ title: '저장됨', message: '도면이 저장되었습니다.' });
toast({ message: '긴급 알림', variant: 'double', duration: 0 });`,
        en: `import { ToastProvider, useToast } from 'linekit';

// App root
<ToastProvider position="bottom-right">
  <App />
</ToastProvider>

// At the call site
const { toast } = useToast();
toast({ title: 'Saved', message: 'The drawing was saved.' });
toast({ message: 'Urgent notification', variant: 'double', duration: 0 });`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
