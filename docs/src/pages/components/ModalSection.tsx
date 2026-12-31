import { useState } from 'react';
import {
  Button,
  Modal,
} from 'linekit';
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function ModalSection() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  return (
    <Section
      id="modal"
      no="17"
      title="Modal"
      en="Component"
      lead="화이트 반투명 베일 위에 이중 외곽선 박스가 뜹니다. document.body로 포털되어 조상의 transform에 영향받지 않고, 포커스 트랩·Esc 닫기·포커스 복원을 제공합니다."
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
              {s} 모달 열기
            </Button>
          ))}
        </div>
      </Demo>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size}
        eyebrow={`MODAL · ${size.toUpperCase()}`}
        title="도면 승인"
        description="승인하면 현재 리비전이 확정됩니다."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={() => setOpen(false)}>승인</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Esc 키, 오버레이 클릭, 닫기 버튼으로 닫을 수 있습니다. Tab 키는 모달
          안에서만 순환합니다.
        </p>
      </Modal>
      <Code>{`import { Modal, Button } from 'linekit';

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
</Modal>`}</Code>
      <PropsTable
        rows={[
          ['open / onClose', 'boolean / () => void', '—', '열림 상태와 닫기 콜백 (필수)'],
          ['title / eyebrow / description', 'ReactNode', '—', '헤더 구성. title은 aria-labelledby로 연결'],
          ['aria-label', 'string', '—', 'title이 없을 때 다이얼로그 이름'],
          ['footer', 'ReactNode', '—', '하단 액션 영역'],
          ['size', "'sm' | 'md' | 'lg'", "'md'", '패널 너비'],
          ['showCloseButton', 'boolean', 'true', '닫기 버튼 표시'],
          ['closeOnOverlayClick / closeOnEscape', 'boolean', 'true', '오버레이 클릭·Esc 닫기 허용'],
          ['disableClose', 'boolean', 'false', '모든 닫기 경로 비활성'],
          ['closeLabel', 'string', "'닫기'", '닫기 버튼 aria-label'],
        ]}
      />
    </Section>
  );
}
