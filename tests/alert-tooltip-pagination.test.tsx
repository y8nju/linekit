import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Alert } from '../src/components/Alert.js';
import { Pagination } from '../src/components/Pagination.js';
import { Tooltip } from '../src/components/Tooltip.js';

describe('Alert', () => {
  it('renders title and description with status role by default', () => {
    render(<Alert title="공지" description="도면이 갱신되었습니다." />);
    const alert = screen.getByRole('status');
    expect(alert).toHaveTextContent('공지');
    expect(alert).toHaveTextContent('도면이 갱신되었습니다.');
  });

  it('uses alert role for urgent variants and honors explicit role', () => {
    const { rerender } = render(<Alert variant="double" title="긴급" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    rerender(<Alert variant="double" role="note" title="메모" />);
    expect(screen.getByRole('note')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('dismisses itself and calls onClose', async () => {
    const onClose = vi.fn();
    render(
      <Alert title="닫을 수 있음" dismissible onClose={onClose}>
        본문
      </Alert>
    );
    await userEvent.click(screen.getByRole('button', { name: '알림 닫기' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('닫을 수 있음')).not.toBeInTheDocument();
  });
});

describe('Tooltip', () => {
  it('shows on focus, links aria-describedby, hides on Escape', async () => {
    render(
      <Tooltip content="저장 단축키 설명" delay={0}>
        <button type="button">저장</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: '저장' });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    trigger.focus();
    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip).toHaveTextContent('저장 단축키 설명');
    expect(trigger.getAttribute('aria-describedby')).toContain(tooltip.id);

    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger.getAttribute('aria-describedby')).toBeNull();
  });

  it('shows on hover and hides on unhover', async () => {
    render(
      <Tooltip content="호버 설명" delay={0} placement="bottom">
        <button type="button">도움말</button>
      </Tooltip>
    );
    await userEvent.hover(screen.getByRole('button', { name: '도움말' }));
    expect(await screen.findByRole('tooltip')).toHaveClass('lk-tooltip--bottom');
    await userEvent.unhover(screen.getByRole('button', { name: '도움말' }));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});

describe('Pagination', () => {
  function Fixture({ totalPages = 10 }: { totalPages?: number }) {
    const [page, setPage] = useState(1);
    return (
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    );
  }

  it('marks the current page and moves on click', async () => {
    render(<Fixture />);
    expect(screen.getByRole('button', { name: '1 페이지' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    await userEvent.click(screen.getByRole('button', { name: '2 페이지' }));
    expect(screen.getByRole('button', { name: '2 페이지' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    await userEvent.click(screen.getByRole('button', { name: '다음 페이지' }));
    expect(screen.getByRole('button', { name: '3 페이지' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('disables prev/next at the boundaries', async () => {
    render(<Fixture totalPages={3} />);
    expect(screen.getByRole('button', { name: '이전 페이지' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: '3 페이지' }));
    expect(screen.getByRole('button', { name: '다음 페이지' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '이전 페이지' })).toBeEnabled();
  });

  it('localizes numbered page labels with a formatter or template', () => {
    const { rerender } = render(
      <Pagination
        page={2}
        totalPages={3}
        onPageChange={() => undefined}
        pageLabel={(page) => `Page ${page}`}
      />
    );
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    rerender(
      <Pagination
        page={2}
        totalPages={3}
        onPageChange={() => undefined}
        pageLabel="Go to page {page}"
      />
    );
    expect(
      screen.getByRole('button', { name: 'Go to page 3' })
    ).toBeInTheDocument();
  });

  it('collapses distant pages with ellipsis and keeps boundaries', () => {
    render(
      <Pagination page={10} totalPages={20} onPageChange={() => undefined} />
    );
    expect(screen.getByRole('button', { name: '1 페이지' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '20 페이지' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '10 페이지' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.queryByRole('button', { name: '5 페이지' })).not.toBeInTheDocument();
  });
});
