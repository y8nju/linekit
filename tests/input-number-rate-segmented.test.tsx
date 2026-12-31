import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { InputNumber } from '../src/components/InputNumber.js';
import { Rate } from '../src/components/Rate.js';
import { Segmented } from '../src/components/Segmented.js';

describe('InputNumber', () => {
  it('renders a spinbutton with value/min/max and localized steppers', () => {
    render(
      <InputNumber
        label="수량"
        defaultValue={3}
        min={0}
        max={10}
        helperText="도움말"
      />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    expect(input).toHaveValue('3');
    expect(input).toHaveAttribute('aria-valuenow', '3');
    expect(input).toHaveAttribute('aria-valuemin', '0');
    expect(input).toHaveAttribute('aria-valuemax', '10');
    expect(screen.getByRole('button', { name: '값 감소' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '값 증가' })).toBeInTheDocument();
  });

  it('steps with the buttons and clamps at the bounds', async () => {
    const onValueChange = vi.fn();
    render(
      <InputNumber
        label="수량"
        defaultValue={9}
        min={0}
        max={10}
        step={2}
        onValueChange={onValueChange}
      />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    await userEvent.click(screen.getByRole('button', { name: '값 증가' }));
    expect(input).toHaveValue('10');
    expect(onValueChange).toHaveBeenLastCalledWith(10);
    expect(screen.getByRole('button', { name: '값 증가' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: '값 감소' }));
    expect(input).toHaveValue('8');
    expect(onValueChange).toHaveBeenLastCalledWith(8);
  });

  it('steps with arrow keys, Shift for ×10, Home/End for the bounds', async () => {
    const onValueChange = vi.fn();
    render(
      <InputNumber
        label="수량"
        defaultValue={5}
        min={0}
        max={100}
        onValueChange={onValueChange}
      />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveValue('6');
    await userEvent.keyboard('{Shift>}{ArrowUp}{/Shift}');
    expect(input).toHaveValue('16');
    await userEvent.keyboard('{ArrowDown}{PageDown}');
    expect(input).toHaveValue('5');
    await userEvent.keyboard('{End}');
    expect(input).toHaveValue('100');
    await userEvent.keyboard('{Home}');
    expect(input).toHaveValue('0');
    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });

  it('commits typed values, null when cleared, and clamps on blur', async () => {
    const onValueChange = vi.fn();
    render(
      <InputNumber
        label="수량"
        defaultValue={1}
        max={10}
        onValueChange={onValueChange}
      />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    await userEvent.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    await userEvent.type(input, '25');
    expect(onValueChange).toHaveBeenLastCalledWith(25);
    await userEvent.tab();
    expect(input).toHaveValue('10');
    expect(onValueChange).toHaveBeenLastCalledWith(10);
  });

  it('reverts unparseable text on blur without committing it', async () => {
    const onValueChange = vi.fn();
    render(
      <InputNumber label="수량" defaultValue={4} onValueChange={onValueChange} />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    await userEvent.clear(input);
    await userEvent.type(input, 'abc');
    expect(input).toHaveValue('abc');
    await userEvent.tab();
    // Empty text committed null; the invalid text never did.
    expect(input).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalledWith(4);
  });

  it('formats and parses with formatter/parser and precision', async () => {
    const onValueChange = vi.fn();
    render(
      <InputNumber
        label="금액"
        defaultValue={12000}
        step={1000}
        formatter={(value) => value.toLocaleString('en-US')}
        parser={(text) => {
          const parsed = Number(text.replace(/[,\s]/g, ''));
          return Number.isFinite(parsed) ? parsed : null;
        }}
        onValueChange={onValueChange}
      />
    );
    const input = screen.getByRole('spinbutton', { name: '금액' });
    expect(input).toHaveValue('12,000');
    await userEvent.click(screen.getByRole('button', { name: '값 증가' }));
    expect(input).toHaveValue('13,000');
    expect(onValueChange).toHaveBeenLastCalledWith(13000);
  });

  it('keeps decimal precision inferred from step', async () => {
    render(<InputNumber label="비율" defaultValue={0.1} step={0.1} max={1} />);
    const input = screen.getByRole('spinbutton', { name: '비율' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(input).toHaveValue('0.3');
    expect(input).toHaveAttribute('aria-valuenow', '0.3');
  });

  it('locks input and steppers when disabled or readOnly, shows error', () => {
    const { rerender } = render(
      <InputNumber label="수량" defaultValue={1} disabled error="범위 초과" />
    );
    const input = screen.getByRole('spinbutton', { name: '수량' });
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('범위 초과');
    expect(screen.getByRole('button', { name: '값 증가' })).toBeDisabled();

    rerender(<InputNumber label="수량" defaultValue={1} readOnly />);
    expect(screen.getByRole('spinbutton', { name: '수량' })).toHaveAttribute(
      'readonly'
    );
    expect(screen.getByRole('button', { name: '값 감소' })).toBeDisabled();
  });

  it('hides steppers with controls={false} and honors custom labels', () => {
    const { rerender } = render(
      <InputNumber label="수량" defaultValue={1} controls={false} />
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(
      <InputNumber
        label="Quantity"
        defaultValue={1}
        decrementLabel="Decrease"
        incrementLabel="Increase"
      />
    );
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Increase' })).toBeInTheDocument();
  });
});

describe('Rate', () => {
  it('renders one slider with square marks reflecting the value', () => {
    const { container } = render(<Rate label="도면 품질" defaultValue={3} />);
    const slider = screen.getByRole('slider', { name: '도면 품질' });
    expect(slider).toHaveAttribute('aria-valuemin', '0');
    expect(slider).toHaveAttribute('aria-valuemax', '5');
    expect(slider).toHaveAttribute('aria-valuenow', '3');
    expect(slider).toHaveAttribute('aria-valuetext', '3 / 5');
    const marks = container.querySelectorAll('.lk-rate-mark');
    expect(marks).toHaveLength(5);
    expect(marks[0]).toHaveAttribute('data-state', 'full');
    expect(marks[2]).toHaveAttribute('data-state', 'full');
    expect(marks[3]).toHaveAttribute('data-state', 'empty');
  });

  it('selects on mark click and clears when clicked again', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Rate ariaLabel="평점" defaultValue={0} onValueChange={onValueChange} />
    );
    const marks = container.querySelectorAll('.lk-rate-mark');
    await userEvent.click(marks[3] as Element);
    expect(onValueChange).toHaveBeenLastCalledWith(4);
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '4');
    await userEvent.click(marks[3] as Element);
    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });

  it('supports half marks from the left half of a mark', () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Rate
        ariaLabel="평점"
        allowHalf
        defaultValue={2.5}
        onValueChange={onValueChange}
      />
    );
    const marks = container.querySelectorAll('.lk-rate-mark');
    expect(marks[2]).toHaveAttribute('data-state', 'half');
    const third = marks[2] as HTMLElement;
    vi.spyOn(third, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      width: 20,
    } as DOMRect);
    fireEvent.click(third, { clientX: 4 });
    // 2.5 is already the value, so allowClear clears it — proving the
    // left-half position resolved to 2.5, not 3.
    expect(onValueChange).toHaveBeenLastCalledWith(0);
    fireEvent.click(third, { clientX: 16 });
    expect(onValueChange).toHaveBeenLastCalledWith(3);
  });

  it('moves with arrow keys, Home clears and End maxes', async () => {
    const onValueChange = vi.fn();
    render(
      <Rate ariaLabel="평점" allowHalf defaultValue={2} onValueChange={onValueChange} />
    );
    const slider = screen.getByRole('slider', { name: '평점' });
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '2.5');
    await userEvent.keyboard('{ArrowDown}');
    expect(slider).toHaveAttribute('aria-valuenow', '2');
    await userEvent.keyboard('{End}');
    expect(slider).toHaveAttribute('aria-valuenow', '5');
    await userEvent.keyboard('{Home}');
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });

  it('does not change when readOnly or disabled', async () => {
    const onValueChange = vi.fn();
    const { container, rerender } = render(
      <Rate ariaLabel="평점" defaultValue={3} readOnly onValueChange={onValueChange} />
    );
    const slider = screen.getByRole('slider', { name: '평점' });
    expect(slider).toHaveAttribute('aria-readonly', 'true');
    expect(slider).toHaveAttribute('tabindex', '0');
    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.click(container.querySelectorAll('.lk-rate-mark')[4] as Element);
    expect(slider).toHaveAttribute('aria-valuenow', '3');
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <Rate ariaLabel="평점" defaultValue={3} disabled onValueChange={onValueChange} />
    );
    const disabledSlider = screen.getByRole('slider', { name: '평점' });
    expect(disabledSlider).toHaveAttribute('aria-disabled', 'true');
    expect(disabledSlider).toHaveAttribute('tabindex', '-1');
  });

  it('reports hover values and previews them', () => {
    const onHoverChange = vi.fn();
    const { container } = render(
      <Rate ariaLabel="평점" defaultValue={1} onHoverChange={onHoverChange} />
    );
    const marks = container.querySelectorAll('.lk-rate-mark');
    fireEvent.mouseMove(marks[3] as Element);
    expect(onHoverChange).toHaveBeenLastCalledWith(4);
    expect(marks[3]).toHaveAttribute('data-state', 'full');
    fireEvent.mouseLeave(screen.getByRole('slider'));
    expect(onHoverChange).toHaveBeenLastCalledWith(null);
    expect(marks[3]).toHaveAttribute('data-state', 'empty');
  });
});

describe('Segmented', () => {
  const options = [
    { label: '평면도', value: 'plan' },
    { label: '단면도', value: 'section', disabled: true },
    { label: '상세도', value: 'detail' },
  ];

  it('renders a radiogroup with the selected segment checked', () => {
    render(<Segmented label="보기 방식" options={options} defaultValue="plan" />);
    expect(screen.getByRole('radiogroup', { name: '보기 방식' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '평면도' })).toHaveAttribute(
      'aria-checked',
      'true'
    );
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveAttribute(
      'aria-checked',
      'false'
    );
    expect(screen.getByRole('radio', { name: '단면도' })).toBeDisabled();
  });

  it('defaults to the first enabled option and selects on click', async () => {
    const onValueChange = vi.fn();
    render(
      <Segmented
        ariaLabel="보기 방식"
        options={['일간', '주간', '월간']}
        onValueChange={onValueChange}
      />
    );
    expect(screen.getByRole('radio', { name: '일간' })).toHaveAttribute(
      'aria-checked',
      'true'
    );
    await userEvent.click(screen.getByRole('radio', { name: '월간' }));
    expect(screen.getByRole('radio', { name: '월간' })).toHaveAttribute(
      'aria-checked',
      'true'
    );
    expect(onValueChange).toHaveBeenCalledWith('월간');
  });

  it('keeps roving tabindex on the selected segment', () => {
    render(<Segmented label="보기 방식" options={options} defaultValue="detail" />);
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveAttribute(
      'tabindex',
      '0'
    );
    expect(screen.getByRole('radio', { name: '평면도' })).toHaveAttribute(
      'tabindex',
      '-1'
    );
  });

  it('moves and selects with arrow keys, skipping disabled, wrapping', async () => {
    const onValueChange = vi.fn();
    render(
      <Segmented
        label="보기 방식"
        options={options}
        defaultValue="plan"
        onValueChange={onValueChange}
      />
    );
    const plan = screen.getByRole('radio', { name: '평면도' });
    plan.focus();
    await userEvent.keyboard('{ArrowRight}');
    // section is disabled, so detail is next
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveAttribute(
      'aria-checked',
      'true'
    );
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith('detail');
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: '평면도' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('radio', { name: '평면도' })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('radio', { name: '상세도' })).toHaveFocus();
  });

  it('applies variant/block classes and disables every segment', () => {
    const { container } = render(
      <Segmented
        label="보기 방식"
        options={options}
        variant="inset"
        block
        disabled
        defaultValue="plan"
      />
    );
    expect(container.querySelector('.lk-segmented--inset')).not.toBeNull();
    expect(container.querySelector('.lk-segmented--block')).not.toBeNull();
    expect(container.querySelector('.lk-segmented-track--inset')).not.toBeNull();
    screen
      .getAllByRole('radio')
      .forEach((radio) => expect(radio).toBeDisabled());
  });

  it('renders icons decoratively and honors option ariaLabel', () => {
    render(
      <Segmented
        ariaLabel="보기 방식"
        options={[
          {
            label: 'P',
            value: 'plan',
            icon: <span data-testid="icon" />,
            ariaLabel: '평면도',
          },
          { label: '상세도', value: 'detail' },
        ]}
        defaultValue="plan"
      />
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '평면도' })).toBeInTheDocument();
  });
});
