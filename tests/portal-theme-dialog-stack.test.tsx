import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Drawer } from '../src/components/Drawer.js';
import { DropdownMenu } from '../src/components/DropdownMenu.js';
import { Modal } from '../src/components/Modal.js';
import { Popover } from '../src/components/Popover.js';
import { LkTheme } from '../src/components/Theme.js';

describe('portaled content inherits the local LkTheme', () => {
  it('Modal overlay carries accent color and data-theme across the portal', () => {
    render(
      <LkTheme accent="#2563eb" theme="dark">
        <Modal open onClose={() => {}} title="확인">
          본문
        </Modal>
      </LkTheme>
    );
    const dialog = screen.getByRole('dialog', { name: '확인' });
    // The dialog really is portaled out of the themed section...
    expect(dialog.closest('.lk-theme')).not.toBeNull();
    const overlay = dialog.parentElement!;
    expect(overlay).toHaveClass('lk-modal-overlay', 'lk-theme');
    expect(overlay).toHaveAttribute('data-theme', 'dark');
    expect(overlay.style.getPropertyValue('--lk-accent-rgb')).toBe(
      '37, 99, 235'
    );
    expect(overlay.parentElement).toBe(document.body);
  });

  it('Drawer overlay carries accent color and data-theme across the portal', () => {
    render(
      <LkTheme accent="150, 24, 120" theme="dark">
        <Drawer open onClose={() => {}} title="필터">
          본문
        </Drawer>
      </LkTheme>
    );
    const overlay = screen.getByRole('dialog', { name: '필터' }).parentElement!;
    expect(overlay).toHaveClass('lk-drawer-overlay', 'lk-theme');
    expect(overlay).toHaveAttribute('data-theme', 'dark');
    expect(overlay.style.getPropertyValue('--lk-accent-rgb')).toBe(
      '150, 24, 120'
    );
  });

  it('DropdownMenu panel carries the trigger section theme', async () => {
    render(
      <LkTheme accent="#1d4ed8" theme="dark">
        <DropdownMenu items={[{ label: '복제' }]}>
          <button type="button">작업</button>
        </DropdownMenu>
      </LkTheme>
    );
    await userEvent.click(screen.getByRole('button', { name: '작업' }));
    const menu = screen.getByRole('menu');
    expect(menu).toHaveClass('lk-dropdown-menu', 'lk-theme');
    expect(menu).toHaveAttribute('data-theme', 'dark');
    expect(menu.style.getPropertyValue('--lk-accent-rgb')).toBe('29, 78, 216');
    expect(menu.parentElement).toBe(document.body);
  });

  it('Popover panel carries the trigger section theme', async () => {
    render(
      <LkTheme accent="#15803d" theme="dark">
        <Popover title="정보" content="본문">
          <button type="button">열기</button>
        </Popover>
      </LkTheme>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    const panel = screen.getByRole('dialog', { name: '정보' });
    expect(panel).toHaveClass('lk-popover-panel', 'lk-theme');
    expect(panel).toHaveAttribute('data-theme', 'dark');
    expect(panel.style.getPropertyValue('--lk-accent-rgb')).toBe('21, 128, 61');
    expect(panel.parentElement).toBe(document.body);
  });

  it('a light section inside a dark page keeps its light canvas', async () => {
    render(
      <div data-theme="dark">
        <LkTheme theme="light">
          <Popover title="정보" content="본문">
            <button type="button">열기</button>
          </Popover>
        </LkTheme>
      </div>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog', { name: '정보' })).toHaveAttribute(
      'data-theme',
      'light'
    );
  });

  it('follows ancestor theme changes while open', async () => {
    function Fixture() {
      const [dark, setDark] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setDark((v) => !v)}>
            테마 전환
          </button>
          <LkTheme accent={dark ? '#60a5fa' : '#2563eb'} theme={dark ? 'dark' : 'light'}>
            <Modal open onClose={() => {}} title="확인">
              본문
            </Modal>
          </LkTheme>
        </>
      );
    }
    render(<Fixture />);
    const overlay = screen.getByRole('dialog', { name: '확인' }).parentElement!;
    expect(overlay).toHaveAttribute('data-theme', 'light');
    await userEvent.click(screen.getByRole('button', { name: '테마 전환' }));
    expect(overlay).toHaveAttribute('data-theme', 'dark');
    expect(overlay.style.getPropertyValue('--lk-accent-rgb')).toBe(
      '96, 165, 250'
    );
  });
});

describe('nested dialogs close one at a time', () => {
  function NestedFixture({
    onOuterClose,
    onInnerClose,
  }: {
    onOuterClose: () => void;
    onInnerClose: () => void;
  }) {
    const [outerOpen, setOuterOpen] = useState(false);
    const [innerOpen, setInnerOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOuterOpen(true)}>
          바깥 열기
        </button>
        <Modal
          open={outerOpen}
          onClose={() => {
            onOuterClose();
            setOuterOpen(false);
          }}
          title="바깥"
        >
          <button type="button" onClick={() => setInnerOpen(true)}>
            안쪽 열기
          </button>
          <Modal
            open={innerOpen}
            onClose={() => {
              onInnerClose();
              setInnerOpen(false);
            }}
            title="안쪽"
          >
            안쪽 본문
          </Modal>
        </Modal>
      </>
    );
  }

  it('Escape closes only the topmost modal, then the outer one', async () => {
    const onOuterClose = vi.fn();
    const onInnerClose = vi.fn();
    render(
      <NestedFixture onOuterClose={onOuterClose} onInnerClose={onInnerClose} />
    );
    await userEvent.click(screen.getByRole('button', { name: '바깥 열기' }));
    await userEvent.click(screen.getByRole('button', { name: '안쪽 열기' }));
    expect(screen.getByRole('dialog', { name: '바깥' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: '안쪽' })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    await userEvent.keyboard('{Escape}');
    expect(onInnerClose).toHaveBeenCalledTimes(1);
    expect(onOuterClose).not.toHaveBeenCalled();
    expect(screen.queryByRole('dialog', { name: '안쪽' })).not.toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: '바깥' })).toBeInTheDocument();
    // Scroll stays locked while the outer dialog remains open, and focus
    // returns into it.
    expect(document.body.style.overflow).toBe('hidden');
    expect(screen.getByRole('button', { name: '안쪽 열기' })).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    expect(onOuterClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(screen.getByRole('button', { name: '바깥 열기' })).toHaveFocus();
  });

  it('both modals mounted open at once still stack by depth', async () => {
    const onOuterClose = vi.fn();
    const onInnerClose = vi.fn();
    function BothOpen() {
      const [innerOpen, setInnerOpen] = useState(true);
      const [outerOpen, setOuterOpen] = useState(true);
      return (
        <Modal
          open={outerOpen}
          onClose={() => {
            onOuterClose();
            setOuterOpen(false);
          }}
          title="바깥"
        >
          <Modal
            open={innerOpen}
            onClose={() => {
              onInnerClose();
              setInnerOpen(false);
            }}
            title="안쪽"
          >
            안쪽 본문
          </Modal>
        </Modal>
      );
    }
    render(<BothOpen />);
    await userEvent.keyboard('{Escape}');
    expect(onInnerClose).toHaveBeenCalledTimes(1);
    expect(onOuterClose).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: '바깥' })).toBeInTheDocument();
  });

  it('a Drawer nested in a Modal closes before the Modal', async () => {
    const onModalClose = vi.fn();
    const onDrawerClose = vi.fn();
    function Fixture() {
      const [drawerOpen, setDrawerOpen] = useState(false);
      const [modalOpen, setModalOpen] = useState(true);
      return (
        <Modal
          open={modalOpen}
          onClose={() => {
            onModalClose();
            setModalOpen(false);
          }}
          title="모달"
        >
          <button type="button" onClick={() => setDrawerOpen(true)}>
            드로어 열기
          </button>
          <Drawer
            open={drawerOpen}
            onClose={() => {
              onDrawerClose();
              setDrawerOpen(false);
            }}
            title="드로어"
          >
            드로어 본문
          </Drawer>
        </Modal>
      );
    }
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: '드로어 열기' }));
    expect(screen.getByRole('dialog', { name: '드로어' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onDrawerClose).toHaveBeenCalledTimes(1);
    expect(onModalClose).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: '모달' })).toBeInTheDocument();
  });
});
