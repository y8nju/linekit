import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from '../src/components/Modal.js';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../src/components/Tabs.js';
import { ToastProvider, useToast } from '../src/components/Toast.js';

describe('Tabs', () => {
  function Fixture() {
    return (
      <Tabs defaultValue="a">
        <TabsList aria-label="예제 탭">
          <TabsTrigger value="a">첫째</TabsTrigger>
          <TabsTrigger value="b">둘째</TabsTrigger>
          <TabsTrigger value="c" disabled>
            셋째
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">패널 A</TabsContent>
        <TabsContent value="b">패널 B</TabsContent>
        <TabsContent value="c">패널 C</TabsContent>
      </Tabs>
    );
  }

  it('switches panels on click', async () => {
    render(<Fixture />);
    expect(screen.getByText('패널 A')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: '둘째' }));
    expect(screen.getByText('패널 B')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: '둘째' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  it('moves with arrow keys and skips disabled tabs', async () => {
    render(<Fixture />);
    screen.getByRole('tab', { name: '첫째' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: '둘째' })).toHaveFocus();
    expect(screen.getByText('패널 B')).toBeInTheDocument();
    await userEvent.keyboard('{ArrowRight}');
    // 셋째 is disabled, wraps to 첫째
    expect(screen.getByRole('tab', { name: '첫째' })).toHaveFocus();
  });

  it('is keyboard reachable with no value/defaultValue', () => {
    render(
      <Tabs>
        <TabsList aria-label="탭">
          <TabsTrigger value="a">첫째</TabsTrigger>
          <TabsTrigger value="b">둘째</TabsTrigger>
        </TabsList>
        <TabsContent value="a">패널 A</TabsContent>
        <TabsContent value="b">패널 B</TabsContent>
      </Tabs>
    );
    expect(screen.getByRole('tab', { name: '첫째' })).toHaveAttribute(
      'tabindex',
      '0'
    );
  });
});

describe('Modal', () => {
  function Fixture({ onClose }: { onClose: () => void }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          열기
        </button>
        <Modal
          open={open}
          onClose={() => {
            onClose();
            setOpen(false);
          }}
          title="확인"
        >
          본문
        </Modal>
      </>
    );
  }

  it('opens as a dialog and closes with Escape', async () => {
    const onClose = vi.fn();
    render(<Fixture onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog', { name: '확인' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes via the close button', async () => {
    const onClose = vi.fn();
    render(<Fixture onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    await userEvent.click(screen.getByRole('button', { name: '닫기' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('Toast', () => {
  function Trigger() {
    const { toast } = useToast();
    return (
      <button
        type="button"
        onClick={() => toast({ message: '저장 완료', duration: 60 })}
      >
        알림
      </button>
    );
  }

  it('shows a toast in the live region and auto-dismisses', async () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );
    await userEvent.click(screen.getByRole('button', { name: '알림' }));
    expect((await screen.findAllByText('저장 완료')).length).toBeGreaterThan(0);
    await waitFor(
      () => expect(screen.queryAllByText('저장 완료')).toHaveLength(0),
      { timeout: 2000 }
    );
  });

  it('dismisses via the close button', async () => {
    function PersistentTrigger() {
      const { toast } = useToast();
      return (
        <button
          type="button"
          onClick={() => toast({ message: '고정 알림', duration: 0 })}
        >
          알림
        </button>
      );
    }
    render(
      <ToastProvider>
        <PersistentTrigger />
      </ToastProvider>
    );
    await userEvent.click(screen.getByRole('button', { name: '알림' }));
    expect((await screen.findAllByText('고정 알림')).length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole('button', { name: '알림 닫기' }));
    expect(screen.queryAllByText('고정 알림')).toHaveLength(0);
  });
});

describe('Toast close labels', () => {
  it('uses the provider label and lets an option override it', async () => {
    function LabelTriggers() {
      const { toast } = useToast();
      return (
        <>
          <button
            type="button"
            onClick={() => toast({ message: 'Provider label', duration: 0 })}
          >
            provider
          </button>
          <button
            type="button"
            onClick={() =>
              toast({
                message: 'Option label',
                duration: 0,
                closeLabel: 'Close this toast',
              })
            }
          >
            option
          </button>
        </>
      );
    }

    render(
      <ToastProvider closeLabel="Dismiss notification">
        <LabelTriggers />
      </ToastProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'provider' }));
    expect(
      await screen.findByRole('button', { name: 'Dismiss notification' })
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'option' }));
    expect(
      await screen.findByRole('button', { name: 'Close this toast' })
    ).toBeInTheDocument();
  });
});
