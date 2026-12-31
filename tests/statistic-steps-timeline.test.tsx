import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Statistic } from '../src/components/Statistic.js';
import { Steps } from '../src/components/Steps.js';
import { Timeline } from '../src/components/Timeline.js';

describe('Statistic', () => {
  it('groups thousands, applies precision, prefix and suffix', () => {
    const { container } = render(
      <Statistic
        label="월 매출"
        value={12845000.5}
        precision={2}
        prefix="₩"
        suffix="원"
        locale="en-US"
      />
    );
    expect(screen.getByText('월 매출')).toHaveClass('lk-statistic-label');
    const number = screen.getByText('12,845,000.50');
    expect(number).toHaveClass('lk-statistic-number', 'lk-num');
    expect(screen.getByText('₩')).toHaveClass('lk-statistic-prefix');
    expect(screen.getByText('원')).toHaveClass('lk-statistic-suffix');
    expect(container.firstChild).toHaveClass(
      'lk-statistic',
      'lk-statistic--default',
      'lk-statistic--md',
      'lk-statistic--align-left'
    );
  });

  it('renders string values as given and honors groupSeparator/formatValue', () => {
    const { rerender } = render(<Statistic value="—" />);
    expect(screen.getByText('—')).toBeInTheDocument();

    rerender(<Statistic value={1234567} groupSeparator={false} locale="en-US" />);
    expect(screen.getByText('1234567')).toBeInTheDocument();

    rerender(
      <Statistic value={1234567} formatValue={(v) => `${(v / 10000).toFixed(1)}만`} />
    );
    expect(screen.getByText('123.5만')).toBeInTheDocument();
  });

  it('shows a signed delta with direction line style and accessible name', () => {
    const { container, rerender } = render(
      <Statistic
        value={100}
        delta={12.4}
        deltaPrecision={1}
        deltaSuffix="%"
        deltaLabel="전월 대비"
        locale="en-US"
      />
    );
    const up = container.querySelector('.lk-statistic-delta');
    expect(up).toHaveClass('lk-statistic-delta--up');
    expect(up).toHaveAttribute('data-direction', 'up');
    expect(container.querySelector('.lk-statistic-delta-value')).toHaveTextContent(
      '+12.4%'
    );
    expect(screen.getByText('증가 +12.4%')).toHaveClass('lk-sr-only');
    expect(screen.getByText('전월 대비')).toHaveClass('lk-statistic-delta-label');
    // Line-drawn arrow, not a filled triangle character.
    expect(container.querySelector('.lk-statistic-delta-arrow')).not.toBeNull();
    expect(container.textContent).not.toContain('▲');

    rerender(<Statistic value={100} delta={-3.2} deltaPrecision={1} locale="en-US" />);
    expect(container.querySelector('.lk-statistic-delta')).toHaveClass(
      'lk-statistic-delta--down'
    );
    expect(screen.getByText('-3.2')).toBeInTheDocument();
    expect(screen.getByText('감소 -3.2')).toBeInTheDocument();

    rerender(<Statistic value={100} delta={0} locale="en-US" />);
    expect(container.querySelector('.lk-statistic-delta')).toHaveClass(
      'lk-statistic-delta--flat'
    );
    expect(screen.getByText('변화 없음 0')).toBeInTheDocument();
  });

  it('lets deltaDirection and deltaAriaLabel override the sign', () => {
    const { container } = render(
      <Statistic
        value={100}
        delta={-5}
        deltaDirection="up"
        deltaAriaLabel="비용 절감 5"
        locale="en-US"
      />
    );
    expect(container.querySelector('.lk-statistic-delta')).toHaveClass(
      'lk-statistic-delta--up'
    );
    expect(screen.getByText('비용 절감 5')).toBeInTheDocument();
  });

  it('applies variant, size, align and description', () => {
    const { container } = render(
      <Statistic
        value={42}
        variant="double"
        size="lg"
        align="right"
        description="집계 기준: 결제 완료"
      />
    );
    expect(container.firstChild).toHaveClass(
      'lk-statistic--double',
      'lk-statistic--lg',
      'lk-statistic--align-right'
    );
    expect(screen.getByText('집계 기준: 결제 완료')).toHaveClass(
      'lk-statistic-description'
    );
  });
});

const stepItems = [
  { title: '장바구니', description: '담은 상품 확인' },
  { title: '배송 정보' },
  { title: '결제' },
  { title: '완료' },
];

describe('Steps', () => {
  it('derives finish/process/wait from current and marks aria-current', () => {
    const { container } = render(<Steps items={stepItems} current={1} />);
    expect(screen.getByRole('list', { name: '단계' })).toHaveClass(
      'lk-steps',
      'lk-steps--horizontal',
      'lk-steps--md',
      'lk-steps--default'
    );
    const items = container.querySelectorAll('.lk-steps-item');
    expect(items).toHaveLength(4);
    expect(items[0]).toHaveAttribute('data-status', 'finish');
    expect(items[1]).toHaveAttribute('data-status', 'process');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[2]).toHaveAttribute('data-status', 'wait');
    expect(items[3]).toHaveAttribute('data-status', 'wait');
    // Finished marker carries a check stroke; waiting markers show numbers.
    expect(items[0]?.querySelector('.lk-steps-glyph')).not.toBeNull();
    expect(screen.getByText('3')).toHaveClass('lk-steps-number');
    expect(screen.getByText('담은 상품 확인')).toHaveClass('lk-steps-description');
    // No buttons without onChange.
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('draws a solid connector after finished steps and dashed otherwise', () => {
    const { container } = render(<Steps items={stepItems} current={2} />);
    const connectors = container.querySelectorAll('.lk-steps-connector');
    expect(connectors).toHaveLength(3);
    expect(connectors[0]).toHaveClass('lk-steps-connector--solid');
    expect(connectors[1]).toHaveClass('lk-steps-connector--solid');
    expect(connectors[2]).toHaveClass('lk-steps-connector--dashed');
  });

  it('reports clicks through onChange with button semantics', async () => {
    const onChange = vi.fn();
    render(
      <Steps
        items={[...stepItems, { title: '잠김', disabled: true }]}
        current={1}
        onChange={onChange}
        ariaLabel="주문 단계"
      />
    );
    expect(screen.getByRole('list', { name: '주문 단계' })).toBeInTheDocument();
    const current = screen.getByRole('button', { name: /배송 정보/ });
    expect(current).toHaveAttribute('aria-current', 'step');

    await userEvent.click(screen.getByRole('button', { name: /결제/ }));
    expect(onChange).toHaveBeenCalledWith(2);

    const disabled = screen.getByRole('button', { name: /잠김/ });
    expect(disabled).toBeDisabled();
    await userEvent.click(disabled);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('supports error status, per-item overrides, icon and vertical/boxed', () => {
    const { container, rerender } = render(
      <Steps items={stepItems} current={1} status="error" />
    );
    const items = container.querySelectorAll('.lk-steps-item');
    expect(items[1]).toHaveAttribute('data-status', 'error');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[1]?.querySelector('.lk-steps-glyph')).not.toBeNull();

    rerender(
      <Steps
        items={[
          { title: '첫째', status: 'finish', icon: <span>◇</span> },
          { title: '둘째', status: 'process' },
        ]}
        orientation="vertical"
        size="sm"
        variant="boxed"
      />
    );
    expect(screen.getByRole('list')).toHaveClass(
      'lk-steps--vertical',
      'lk-steps--sm',
      'lk-steps--boxed'
    );
    expect(screen.getByText('◇')).toBeInTheDocument();
    const boxed = container.querySelectorAll('.lk-steps-item');
    expect(boxed[1]).toHaveAttribute('aria-current', 'step');
  });

  it('renders nothing for empty items', () => {
    const { container } = render(<Steps items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});

const timelineItems = [
  { time: '2026-12-01', title: '도면 접수', status: 'finish' as const },
  {
    time: '2026-12-20',
    title: '시공 중',
    description: '골조 공사 진행률 60%',
    status: 'process' as const,
  },
  { time: '2027-01-15', title: '준공 검사', status: 'wait' as const },
];

describe('Timeline', () => {
  it('renders square markers, time and status classes in left mode', () => {
    const { container } = render(<Timeline items={timelineItems} />);
    expect(screen.getByRole('list', { name: '타임라인' })).toHaveClass(
      'lk-timeline',
      'lk-timeline--left',
      'lk-timeline--md',
      'lk-timeline--default'
    );
    const items = container.querySelectorAll('.lk-timeline-item');
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveAttribute('data-status', 'finish');
    expect(items[0]?.querySelector('.lk-timeline-glyph')).not.toBeNull();
    expect(items[1]).toHaveAttribute('data-status', 'process');
    expect(items[1]?.querySelector('.lk-timeline-marker-inner')).not.toBeNull();
    expect(items[2]).toHaveAttribute('data-status', 'wait');
    expect(screen.getByText('2026-12-20')).toHaveClass('lk-timeline-time', 'lk-num');
    expect(screen.getByText('골조 공사 진행률 60%')).toHaveClass(
      'lk-timeline-description'
    );
  });

  it('draws a solid connector after finished entries and dashed otherwise', () => {
    const { container } = render(<Timeline items={timelineItems} />);
    const connectors = container.querySelectorAll('.lk-timeline-connector');
    expect(connectors).toHaveLength(2);
    expect(connectors[0]).toHaveClass('lk-timeline-connector--solid');
    expect(connectors[1]).toHaveClass('lk-timeline-connector--dashed');
  });

  it('alternates sides in alternate mode', () => {
    const { container } = render(
      <Timeline items={timelineItems} mode="alternate" ariaLabel="이력" />
    );
    expect(screen.getByRole('list', { name: '이력' })).toHaveClass(
      'lk-timeline--alternate'
    );
    const items = container.querySelectorAll('.lk-timeline-item');
    expect(items[0]).toHaveClass('lk-timeline-item--left');
    expect(items[1]).toHaveClass('lk-timeline-item--right');
    expect(items[2]).toHaveClass('lk-timeline-item--left');
  });

  it('reverses order without mutating, defaults status to finish, supports error/icon', () => {
    const items = [
      { title: '첫 배포' },
      { title: '배포 실패', status: 'error' as const, icon: <span>◇</span> },
    ];
    const { container } = render(
      <Timeline items={items} reverse variant="boxed" size="sm" />
    );
    expect(screen.getByRole('list')).toHaveClass(
      'lk-timeline--boxed',
      'lk-timeline--sm'
    );
    const rendered = container.querySelectorAll('.lk-timeline-item');
    expect(rendered[0]).toHaveTextContent('배포 실패');
    expect(rendered[0]).toHaveAttribute('data-status', 'error');
    expect(screen.getByText('◇')).toBeInTheDocument();
    expect(rendered[1]).toHaveTextContent('첫 배포');
    expect(rendered[1]).toHaveAttribute('data-status', 'finish');
    expect(items[0]?.title).toBe('첫 배포');
  });

  it('renders nothing for empty items', () => {
    const { container } = render(<Timeline items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
