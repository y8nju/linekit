import { useState } from 'react';
import {
  Button,
  Modal,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  openButton: string;
  modalTitle: string;
  modalDescription: string;
  cancel: string;
  approve: string;
  modalBody: string;
  closeLabel: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '화이트 반투명 베일 위에 이중 외곽선 박스가 뜹니다. document.body로 포털되어 조상의 transform에 영향받지 않고, 포커스 트랩·Esc 닫기·포커스 복원을 제공합니다.',
    openButton: '모달 열기',
    modalTitle: '도면 승인',
    modalDescription: '승인하면 현재 리비전이 확정됩니다.',
    cancel: '취소',
    approve: '승인',
    modalBody: 'Esc 키, 오버레이 클릭, 닫기 버튼으로 닫을 수 있습니다. Tab 키는 모달 안에서만 순환합니다.',
    closeLabel: '닫기',
    props: [
      ['open / onClose', 'boolean / () => void', '—', '열림 상태와 닫기 콜백 (필수)'],
      ['title / eyebrow / description', 'ReactNode', '—', '헤더 구성. title은 aria-labelledby로 연결'],
      ['aria-label', 'string', '—', 'title이 없을 때 다이얼로그 이름'],
      ['footer', 'ReactNode', '—', '하단 액션 영역'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '패널 너비'],
      ['showCloseButton', 'boolean', 'true', '닫기 버튼 표시'],
      ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', '오버레이 클릭·Esc 닫기 허용'],
      ['disableClose', 'boolean', 'false', '모든 닫기 경로 비활성'],
      ['closeLabel', 'string', "'닫기'", '닫기 버튼 aria-label'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A double-outlined box floats over a translucent white veil. It portals to document.body, so ancestor transforms cannot affect it, and it provides a focus trap, Esc to close, and focus restoration.',
    openButton: 'Open modal',
    modalTitle: 'Approve drawing',
    modalDescription: 'Approving locks in the current revision.',
    cancel: 'Cancel',
    approve: 'Approve',
    modalBody: 'Close it with the Esc key, an overlay click, or the close button. Tab cycles only within the modal.',
    closeLabel: 'Close',
    props: [
      ['open / onClose', 'boolean / () => void', '—', 'Open state and close callback (required)'],
      ['title / eyebrow / description', 'ReactNode', '—', 'Header content. title is wired up via aria-labelledby'],
      ['aria-label', 'string', '—', 'Dialog name when there is no title'],
      ['footer', 'ReactNode', '—', 'Bottom action area'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Panel width'],
      ['showCloseButton', 'boolean', 'true', 'Show the close button'],
      ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', 'Allow closing via overlay click / Esc'],
      ['disableClose', 'boolean', 'false', 'Disable every close path'],
      ['closeLabel', 'string', "'Close'", 'aria-label for the close button'],
    ],
  },
};

export function ModalSection() {
  const t = useStrings(STRINGS);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  return (
    <Section
      id="modal"
      no="17"
      title="Modal"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-row">
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <Button
              key={s}
              variant={s === 'md' ? 'primary' : 'secondary'}
              onClick={() => {
                setSize(s);
                setOpen(true);
              }}
            >
              {s} {t.openButton}
            </Button>
          ))}
        </div>
      </Demo>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size}
        eyebrow={`MODAL · ${size.toUpperCase()}`}
        title={t.modalTitle}
        description={t.modalDescription}
        closeLabel={t.closeLabel}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button onClick={() => setOpen(false)}>{t.approve}</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>{t.modalBody}</p>
      </Modal>
      <Code>{{
        ko: `import { Modal, Button } from 'linekit';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>열기</Button>
<Modal
  open={open}
  onClose={() => setOpen(false)}
  eyebrow="MODAL"
  title="도면 승인"
  description="승인하면 현재 리비전이 확정됩니다."
  footer={<Button onClick={() => setOpen(false)}>승인</Button>}
>
  본문 내용
</Modal>`,
        en: `import { Modal, Button } from 'linekit';

const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Modal
  open={open}
  onClose={() => setOpen(false)}
  eyebrow="MODAL"
  title="Approve drawing"
  description="Approving locks the current revision."
  footer={<Button onClick={() => setOpen(false)}>Approve</Button>}
>
  Body content
</Modal>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
