import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Radio, RadioGroup } from '../src/components/RadioGroup.js';

function Fixture(props: {
  onValueChange?: (value: string) => void;
  defaultValue?: string;
}) {
  return (
    <RadioGroup
      label="도면 종류"
      name="drawing"
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
    >
      <Radio value="plan" label="평면도" />
      <Radio value="section" label="단면도" disabled />
      <Radio value="detail" label="상세도" />
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('renders a radiogroup with native radios sharing one name', () => {
    render(<Fixture defaultValue="plan" />);
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    radios.forEach((radio) => expect(radio).toHaveAttribute('name', 'drawing'));
    expect(screen.getByLabelText('평면도')).toBeChecked();
  });

  it('selects on click and reports onValueChange', async () => {
    const onValueChange = vi.fn();
    render(<Fixture onValueChange={onValueChange} />);
    await userEvent.click(screen.getByLabelText('상세도'));
    expect(screen.getByLabelText('상세도')).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('detail');
  });

  it('keeps roving tabindex: first enabled is tabbable with no selection', () => {
    render(<Fixture />);
    expect(screen.getByLabelText('평면도')).toHaveAttribute('tabindex', '0');
    expect(screen.getByLabelText('상세도')).toHaveAttribute('tabindex', '-1');
  });

  it('moves selection with arrow keys, skipping disabled', async () => {
    const onValueChange = vi.fn();
    render(<Fixture defaultValue="plan" onValueChange={onValueChange} />);
    const plan = screen.getByLabelText('평면도');
    plan.focus();
    await userEvent.keyboard('{ArrowDown}');
    // section is disabled, so detail is next
    expect(screen.getByLabelText('상세도')).toBeChecked();
    expect(screen.getByLabelText('상세도')).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith('detail');
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByLabelText('평면도')).toBeChecked();
    await userEvent.keyboard('{End}');
    expect(screen.getByLabelText('상세도')).toBeChecked();
    await userEvent.keyboard('{Home}');
    expect(screen.getByLabelText('평면도')).toBeChecked();
  });

  it('disables every radio when the group is disabled', () => {
    render(
      <RadioGroup label="그룹" disabled>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>
    );
    screen.getAllByRole('radio').forEach((radio) => expect(radio).toBeDisabled());
  });
});
