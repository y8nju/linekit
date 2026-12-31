import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Textarea } from '../src/components/Textarea.js';

describe('Textarea', () => {
  it('connects label, helper and error via aria-describedby', () => {
    render(
      <Textarea
        label="메모"
        helperText="자유롭게 입력"
        error="필수 항목입니다"
        defaultValue="hi"
      />
    );
    const textarea = screen.getByLabelText('메모');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    const describedBy = textarea.getAttribute('aria-describedby') ?? '';
    const ids = describedBy.split(' ');
    expect(ids).toHaveLength(2);
    expect(document.getElementById(ids[0] ?? '')).toHaveTextContent(
      '필수 항목입니다'
    );
    expect(document.getElementById(ids[1] ?? '')).toHaveTextContent(
      '자유롭게 입력'
    );
    expect(screen.getByRole('alert')).toHaveTextContent('필수 항목입니다');
  });

  it('applies variant/size classes and rows', () => {
    render(
      <Textarea
        aria-label="설명"
        variant="underline"
        size="lg"
        rows={6}
        disabled
      />
    );
    const textarea = screen.getByLabelText('설명');
    expect(textarea).toHaveClass('lk-textarea--underline');
    expect(textarea).toHaveClass('lk-textarea--lg');
    expect(textarea).toHaveAttribute('rows', '6');
    expect(textarea).toBeDisabled();
  });

  it('fires onChange while typing', async () => {
    const onChange = vi.fn();
    render(<Textarea aria-label="메모" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('메모'), 'abc');
    expect(onChange).toHaveBeenCalledTimes(3);
    expect(screen.getByLabelText('메모')).toHaveValue('abc');
  });

  it('marks autoResize with its class', () => {
    render(<Textarea aria-label="메모" autoResize maxRows={5} />);
    expect(screen.getByLabelText('메모')).toHaveClass(
      'lk-textarea--auto-resize'
    );
  });
});
