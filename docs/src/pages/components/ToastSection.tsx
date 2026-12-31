import {
  Button,
  Divider,
  Toast,
  useToast,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function ToastSection() {
  const { toast } = useToast();
  const variants = ['default', 'strong', 'dashed', 'soft', 'double'] as const;
  return (
    <Section
      id="toast"
      no="17"
      title="Toast"
      en="Component"
      lead="ToastProvider와 useToast 훅으로 띄우는 알림입니다. 상시 라이브 영역이 스크린리더에 알리고, 호버·포커스 중에는 자동 닫힘 타이머가 멈춥니다. strong/double 변형은 assertive로 공지됩니다."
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
                    message: '토스트 메시지입니다.',
                    variant,
                  })
                }
              >
                {variant} 토스트
              </Button>
            ))}
            <Button
              variant="dashed"
              onClick={() =>
                toast({
                  title: '지속 토스트',
                  message: 'duration: 0이면 자동으로 닫히지 않습니다.',
                  duration: 0,
                })
              }
            >
              duration 0
            </Button>
          </div>
          <Divider variant="dashed" label="STANDALONE" />
          <div className="g-stack" style={{ maxWidth: 420 }}>
            <Toast title="단독 Toast" message="Provider 없이 직접 렌더링한 모습입니다." />
            <Toast variant="double" title="긴급" message="double 변형은 assertive로 공지됩니다." />
          </div>
        </div>
      </Demo>
      <Code>{`import { ToastProvider, useToast } from 'linekit';

// 앱 루트
<ToastProvider position="bottom-right">
  <App />
</ToastProvider>

// 사용처
const { toast } = useToast();
toast({ title: '저장됨', message: '도면이 저장되었습니다.' });
toast({ message: '긴급 알림', variant: 'double', duration: 0 });`}</Code>
      <PropsTable
        rows={[
          ['ToastProvider position', "'bottom-center' | 'bottom-right' | 'top-center' | 'top-right'", "'bottom-center'", '토스트 위치'],
          ['ToastProvider defaultDuration', 'number', '3200', '기본 자동 닫힘 시간(ms)'],
          ['ToastProvider maxToasts', 'number', '4', '동시 표시 최대 개수'],
          ['toast(options | string)', '(ToastOptions | string) => string', '—', '토스트 id 반환. dismiss(id) / clear() 제공'],
          ['options.variant', "'default' | 'strong' | 'dashed' | 'soft' | 'double'", "'default'", '선의 종류. strong/double은 긴급 공지'],
          ['options.duration', 'number', '3200', '0이면 지속. 호버·포커스 시 타이머 정지'],
          ['options.title / message / action', 'ReactNode', '—', '제목·본문·액션 슬롯'],
        ]}
      />
    </Section>
  );
}
