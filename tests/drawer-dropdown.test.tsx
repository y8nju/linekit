import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Drawer } from '../src/components/Drawer.js';
import {
  DropdownMenu,
  type DropdownMenuItem,
} from '../src/components/DropdownMenu.js';

describe('Drawer', () => {
  function Fixture({
    onClose,
    side,
  }: {
    onClose: () => void;
    side?: 'left' | 'right' | 'top' | 'bottom';
  }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          열기
        </button>
        <Drawer
          open={open}
          onClose={() => {
            onClose();
            setOpen(false);
          }}
          side={side}
          title="필터"
          description="조건을 고르세요."
          footer={<button type="button">적용</button>}
        >
          본문
        </Drawer>
      </>
    );
  }

  it('opens as a dialog anchored to the right by default and closes with Escape', async () => {
    const onClose = vi.fn();
    render(<Fixture onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    const dialog = screen.getByRole('dialog', { name: '필터' });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveClass('lk-drawer-panel--right');
    expect(dialog).toHaveClass('lk-drawer-panel--md');
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    // Focus returns to the opener.
    expect(screen.getByRole('button', { name: '열기' })).toHaveFocus();
  });

  it('closes on overlay click but not on panel click', async () => {
    const onClose = vi.fn();
    render(<Fixture onClose={onClose} side="left" />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    const dialog = screen.getByRole('dialog', { name: '필터' });
    expect(dialog).toHaveClass('lk-drawer-panel--left');
    await userEvent.click(screen.getByText('본문'));
    expect(onClose).not.toHaveBeenCalled();
    const overlay = dialog.parentElement;
    expect(overlay).toHaveClass('lk-drawer-overlay');
    await userEvent.click(overlay!);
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

describe('DropdownMenu', () => {
  function Fixture({ onSelect }: { onSelect: (label: string) => void }) {
    const items: DropdownMenuItem[] = [
      { label: '복제', onSelect: () => onSelect('복제'), shortcut: '⌘D' },
      { label: '이름 변경', onSelect: () => onSelect('이름 변경') },
      { separator: true },
      { label: '삭제', onSelect: () => onSelect('삭제'), disabled: true },
      { label: '보관', onSelect: () => onSelect('보관') },
    ];
    return (
      <>
        <DropdownMenu items={items}>
          <button type="button">작업</button>
        </DropdownMenu>
        <button type="button">바깥</button>
      </>
    );
  }

  it('opens on click with menu semantics and selects with Enter', async () => {
    const onSelect = vi.fn();
    render(<Fixture onSelect={onSelect} />);
    const trigger = screen.getByRole('button', { name: '작업' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('separator')).toBeInTheDocument();
    // First enabled item receives focus (roving tabindex).
    expect(screen.getByRole('menuitem', { name: '복제' })).toHaveFocus();
    expect(screen.getByRole('menuitem', { name: '복제' })).toHaveAttribute(
      'tabindex',
      '0'
    );
    expect(
      screen.getByRole('menuitem', { name: '이름 변경' })
    ).toHaveAttribute('tabindex', '-1');

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '이름 변경' })).toHaveFocus();
    // Skips separator and disabled 삭제.
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '보관' })).toHaveFocus();
    // Wraps around.
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '복제' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('menuitem', { name: '보관' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('menuitem', { name: '복제' })).toHaveFocus();

    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('이름 변경');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('opens with ArrowDown/ArrowUp from the trigger and closes with Escape', async () => {
    const onSelect = vi.fn();
    render(<Fixture onSelect={onSelect} />);
    const trigger = screen.getByRole('button', { name: '작업' });
    trigger.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitem', { name: '보관' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onSelect).not.toHaveBeenCalled();

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: '복제' })).toHaveFocus();
    await userEvent.keyboard('{Tab}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes on outside click and selects on item click', async () => {
    const onSelect = vi.fn();
    render(<Fixture onSelect={onSelect} />);
    const trigger = screen.getByRole('button', { name: '작업' });

    await userEvent.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '바깥' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(onSelect).not.toHaveBeenCalled();

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('menuitem', { name: '보관' }));
    expect(onSelect).toHaveBeenCalledWith('보관');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('supports typeahead by first character', async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        items={[
          { label: 'Apple', onSelect: () => onSelect('Apple') },
          { label: 'Banana', onSelect: () => onSelect('Banana') },
          { label: 'Blueberry', onSelect: () => onSelect('Blueberry') },
        ]}
        trigger={<button type="button">Fruit</button>}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: 'Fruit' }));
    expect(screen.getByRole('menuitem', { name: 'Apple' })).toHaveFocus();
    await userEvent.keyboard('b');
    expect(screen.getByRole('menuitem', { name: 'Banana' })).toHaveFocus();
    // Repeated character cycles to the next match.
    await userEvent.keyboard('b');
    expect(screen.getByRole('menuitem', { name: 'Blueberry' })).toHaveFocus();
  });
});
