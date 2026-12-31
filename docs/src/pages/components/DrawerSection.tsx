import { useState } from 'react';
import {
  Button,
  Drawer,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  openButton: string;
  drawerTitle: string;
  drawerDescription: string;
  cancel: string;
  apply: string;
  drawerBody: string;
  closeLabel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '화면 가장자리에 붙는 패널 다이얼로그입니다. Modal과 같은 접근성 계약(포털, 포커스 트랩, Esc 닫기, 스크롤 잠금, 포커스 복원)을 따르며 side로 붙는 방향을, size로 패널 크기를 정합니다.',
    openButton: '드로어 열기',
    drawerTitle: '필터',
    drawerDescription: '조건을 고르고 적용하세요.',
    cancel: '취소',
    apply: '적용',
    drawerBody: 'Esc 키, 오버레이 클릭, 닫기 버튼으로 닫을 수 있습니다. Tab 키는 드로어 안에서만 순환합니다.',
    closeLabel: '닫기',
    props: [
      ['open / onClose', 'boolean / () => void', '—', '열림 상태와 닫기 콜백 (필수)'],
      ['side', "'left' | 'right' | 'top' | 'bottom'", "'right'", '패널이 붙는 가장자리'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '패널 너비 (top/bottom은 높이)'],
      ['title / description', 'ReactNode', '—', '헤더 구성. title은 aria-labelledby로 연결'],
      ['aria-label', 'string', '—', 'title이 없을 때 다이얼로그 이름'],
      ['footer', 'ReactNode', '—', '하단 액션 영역'],
      ['showCloseButton', 'boolean', 'true', '닫기 버튼 표시'],
      ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', '오버레이 클릭·Esc 닫기 허용'],
      ['disableClose', 'boolean', 'false', '모든 닫기 경로 비활성'],
      ['closeLabel', 'string', "'닫기'", '닫기 버튼 aria-label'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A panel dialog anchored to a screen edge. It follows the same accessibility contract as Modal (portal, focus trap, Esc to close, scroll lock, focus restoration); side picks the edge and size the panel extent.',
    openButton: 'Open drawer',
    drawerTitle: 'Filters',
    drawerDescription: 'Pick conditions and apply them.',
    cancel: 'Cancel',
    apply: 'Apply',
    drawerBody: 'Close it with the Esc key, an overlay click, or the close button. Tab cycles only within the drawer.',
    closeLabel: 'Close',
    props: [
      ['open / onClose', 'boolean / () => void', '—', 'Open state and close callback (required)'],
      ['side', "'left' | 'right' | 'top' | 'bottom'", "'right'", 'Edge the panel is anchored to'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Panel width (height for top/bottom)'],
      ['title / description', 'ReactNode', '—', 'Header content. title is wired up via aria-labelledby'],
      ['aria-label', 'string', '—', 'Dialog name when there is no title'],
      ['footer', 'ReactNode', '—', 'Bottom action area'],
      ['showCloseButton', 'boolean', 'true', 'Show the close button'],
      ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', 'Allow closing via overlay click / Esc'],
      ['disableClose', 'boolean', 'false', 'Disable every close path'],
      ['closeLabel', 'string', "'Close'", 'aria-label for the close button'],
    ],
  },
};

export function DrawerSection() {
  const t = useStrings(STRINGS);
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<'left' | 'right' | 'top' | 'bottom'>('right');
  return (
    <Section
      id="drawer"
      no="28"
      title="Drawer"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-row">
          {(['left', 'right', 'top', 'bottom'] as const).map((s) => (
            <Button
              key={s}
              variant={s === 'right' ? 'primary' : 'secondary'}
              onClick={() => {
                setSide(s);
                setOpen(true);
              }}
            >
              {s} {t.openButton}
            </Button>
          ))}
        </div>
      </Demo>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={t.drawerTitle}
        description={t.drawerDescription}
        closeLabel={t.closeLabel}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button onClick={() => setOpen(false)}>{t.apply}</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>{t.drawerBody}</p>
      </Drawer>
      <Code>{{
        ko: `import { Drawer, Button } from 'linekit';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>열기</Button>
<Drawer
  open={open}
  onClose={() => setOpen(false)}
  side="right"
  size="md"
  title="필터"
  description="조건을 고르고 적용하세요."
  footer={<Button onClick={() => setOpen(false)}>적용</Button>}
>
  본문 내용
</Drawer>`,
        en: `import { Drawer, Button } from 'linekit';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Drawer
  open={open}
  onClose={() => setOpen(false)}
  side="right"
  size="md"
  title="Filters"
  description="Choose conditions and apply them."
  footer={<Button onClick={() => setOpen(false)}>Apply</Button>}
>
  Body content
</Drawer>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
