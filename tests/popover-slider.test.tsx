import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Popover } from '../src/components/Popover.js';
import { Slider } from '../src/components/Slider.js';

describe('Popover', () => {
  it('opens on trigger click with dialog semantics and moves focus inside', async () => {
    render(
      <Popover
        title="도면 정보"
        content={<button type="button">패널 버튼</button>}
      >
        <button type="button">정보 열기</button>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: '정보 열기' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: '도면 정보' });
    expect(dialog).toHaveClass('lk-popover-panel');
    expect(dialog).toHaveAttribute('data-placement', 'bottom');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger.getAttribute('aria-controls')).toBe(dialog.id);
    // Focus lands on the first focusable element in the panel.
    expect(screen.getByRole('button', { name: '패널 버튼' })).toHaveFocus();

    // Clicking the trigger again toggles it closed.
    await userEvent.click(trigger);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('does not close when clicking inside the portaled panel', async () => {
    render(
      <Popover
        title="제목"
        content={<button type="button">패널 버튼</button>}
      >
        <button type="button">열기</button>
      </Popover>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    await userEvent.click(screen.getByRole('button', { name: '패널 버튼' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('focuses the panel itself when content has no focusable element', async () => {
    render(
      <Popover aria-label="설명" content="텍스트만 있습니다">
        <button type="button">열기</button>
      </Popover>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog', { name: '설명' })).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const onOpenChange = vi.fn();
    render(
      <Popover
        title="제목"
        content={<button type="button">안쪽</button>}
        onOpenChange={onOpenChange}
      >
        <button type="button">열기</button>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: '열기' });
    await userEvent.click(trigger);
    expect(screen.getByRole('button', { name: '안쪽' })).toHaveFocus();

    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('closes on outside click', async () => {
    render(
      <>
        <Popover title="제목" content="본문">
          <button type="button">열기</button>
        </Popover>
        <button type="button">바깥 버튼</button>
      </>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: '바깥 버튼' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('honors closeOnOutsideClick={false} and closeOnEscape={false}', async () => {
    render(
      <>
        <Popover
          title="제목"
          content="본문"
          closeOnOutsideClick={false}
          closeOnEscape={false}
        >
          <button type="button">열기</button>
        </Popover>
        <button type="button">바깥 버튼</button>
      </>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    await userEvent.click(screen.getByRole('button', { name: '바깥 버튼' }));
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('supports controlled open state', async () => {
    function Fixture() {
      const [open, setOpen] = useState(false);
      return (
        <Popover
          open={open}
          onOpenChange={setOpen}
          title="제어형"
          content={
            <button type="button" onClick={() => setOpen(false)}>
              안에서 닫기
            </button>
          }
        >
          <button type="button">열기</button>
        </Popover>
      );
    }
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(screen.getByRole('dialog', { name: '제어형' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: '안에서 닫기' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('chains the trigger onClick and respects preventDefault', async () => {
    const onClick = vi.fn((event: React.MouseEvent) =>
      event.preventDefault()
    );
    render(
      <Popover title="제목" content="본문">
        <button type="button" onClick={onClick}>
          열기
        </button>
      </Popover>
    );
    await userEvent.click(screen.getByRole('button', { name: '열기' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Slider', () => {
  it('links label, helper text, and value display', () => {
    render(
      <Slider
        label="불투명도"
        defaultValue={40}
        showValue
        formatValue={(value) => `${value}%`}
        helperText="방향키로 조절합니다"
      />
    );
    const slider = screen.getByLabelText('불투명도');
    expect(slider).toHaveAttribute('type', 'range');
    expect(slider).toHaveValue('40');
    expect(slider).toHaveAttribute('aria-valuetext', '40%');
    const helper = screen.getByText('방향키로 조절합니다');
    expect(slider.getAttribute('aria-describedby')).toContain(helper.id);
    expect(screen.getByText('40%')).toHaveClass('lk-slider-value');
  });

  it('reports value changes as numbers and updates the shown value', () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        label="불투명도"
        defaultValue={40}
        showValue
        onValueChange={onValueChange}
      />
    );
    const slider = screen.getByLabelText('불투명도');
    fireEvent.change(slider, { target: { value: '65' } });
    expect(onValueChange).toHaveBeenCalledWith(65);
    expect(slider).toHaveValue('65');
    expect(screen.getByText('65')).toBeInTheDocument();
  });

  it('supports keyboard adjustment through the native range input', async () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        aria-label="축척"
        defaultValue={3}
        min={1}
        max={10}
        step={1}
        onValueChange={onValueChange}
      />
    );
    const slider = screen.getByRole('slider', { name: '축척' });
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(slider).toHaveValue('4');
    expect(onValueChange).toHaveBeenLastCalledWith(4);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(slider).toHaveValue('2');
    expect(onValueChange).toHaveBeenLastCalledWith(2);
    expect(onValueChange).toHaveBeenCalledTimes(3);

    await userEvent.keyboard('{End}');
    expect(slider).toHaveValue('10');
    await userEvent.keyboard('{Home}');
    expect(slider).toHaveValue('1');
    await userEvent.keyboard('{PageUp}');
    expect(slider).toHaveValue('2');
    expect(onValueChange).toHaveBeenLastCalledWith(2);
  });

  it('exposes min/max/step and controlled value', () => {
    const { rerender } = render(
      <Slider aria-label="값" value={5} min={0} max={20} step={5} showValue />
    );
    const slider = screen.getByRole('slider', { name: '값' });
    expect(slider).toHaveAttribute('min', '0');
    expect(slider).toHaveAttribute('max', '20');
    expect(slider).toHaveAttribute('step', '5');
    expect(slider).toHaveValue('5');
    rerender(
      <Slider aria-label="값" value={15} min={0} max={20} step={5} showValue />
    );
    expect(slider).toHaveValue('15');
    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('wires error with role=alert and aria-invalid', () => {
    render(
      <Slider
        label="오류 상태"
        defaultValue={80}
        error="허용 범위를 벗어났습니다."
      />
    );
    const slider = screen.getByLabelText('오류 상태');
    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('허용 범위를 벗어났습니다.');
    expect(error).toHaveClass('lk-slider-error');
    expect(slider).toHaveAttribute('aria-invalid', 'true');
    expect(slider.getAttribute('aria-describedby')).toContain(error.id);
  });

  it('applies size/variant classes and disabled state', () => {
    const { container } = render(
      <Slider
        aria-label="비활성"
        size="lg"
        variant="dashed"
        defaultValue={30}
        disabled
      />
    );
    const slider = screen.getByRole('slider', { name: '비활성' });
    expect(slider).toBeDisabled();
    expect(slider).toHaveClass('lk-slider-input');
    expect(slider).toHaveClass('lk-slider-input--lg');
    expect(slider).toHaveClass('lk-slider-input--dashed');
    const root = container.querySelector('.lk-slider');
    expect(root).toHaveClass('lk-slider--lg');
    expect(root).toHaveClass('lk-slider--dashed');
    expect(root).toHaveAttribute('data-variant', 'dashed');
    expect((root as HTMLElement).style.getPropertyValue('--lk-slider-percent')).toBe(
      '30%'
    );
  });
});
