import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Accordion, AccordionItem } from '../src/components/Accordion.js';
import { Breadcrumb } from '../src/components/Breadcrumb.js';
import { Progress } from '../src/components/Progress.js';
import { Spinner } from '../src/components/Spinner.js';

function AccordionFixture({
  type = 'single',
  collapsible = false,
}: {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
}) {
  const items = (
    <>
      <AccordionItem value="a" title="첫째">
        첫째 본문
      </AccordionItem>
      <AccordionItem value="b" title="둘째" disabled>
        둘째 본문
      </AccordionItem>
      <AccordionItem value="c" title="셋째">
        셋째 본문
      </AccordionItem>
    </>
  );
  return type === 'multiple' ? (
    <Accordion type="multiple" defaultValue={['a']}>
      {items}
    </Accordion>
  ) : (
    <Accordion type="single" collapsible={collapsible} defaultValue="a">
      {items}
    </Accordion>
  );
}

describe('Accordion', () => {
  it('opens one item at a time in single mode and links aria-controls', async () => {
    render(<AccordionFixture />);
    const first = screen.getByRole('button', { name: '첫째' });
    const third = screen.getByRole('button', { name: '셋째' });
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(third).toHaveAttribute('aria-expanded', 'false');

    const panel = screen.getByRole('region', { name: '첫째' });
    expect(first.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel).toHaveTextContent('첫째 본문');

    await userEvent.click(third);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(third).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: '셋째' })).toBeVisible();
  });

  it('keeps the open item open unless collapsible', async () => {
    const { rerender } = render(<AccordionFixture />);
    await userEvent.click(screen.getByRole('button', { name: '첫째' }));
    expect(screen.getByRole('button', { name: '첫째' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    rerender(<AccordionFixture collapsible />);
    await userEvent.click(screen.getByRole('button', { name: '첫째' }));
    expect(screen.getByRole('button', { name: '첫째' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('toggles items independently in multiple mode', async () => {
    render(<AccordionFixture type="multiple" />);
    await userEvent.click(screen.getByRole('button', { name: '셋째' }));
    expect(screen.getByRole('button', { name: '첫째' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(screen.getByRole('button', { name: '셋째' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    await userEvent.click(screen.getByRole('button', { name: '첫째' }));
    expect(screen.getByRole('button', { name: '첫째' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('disables disabled items and skips them in header keyboard navigation', async () => {
    render(<AccordionFixture />);
    expect(screen.getByRole('button', { name: '둘째' })).toBeDisabled();

    const first = screen.getByRole('button', { name: '첫째' });
    const third = screen.getByRole('button', { name: '셋째' });
    first.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(third).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(first).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(third).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(first).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(third).toHaveFocus();
  });

  it('reports controlled changes through onValueChange', async () => {
    const onValueChange = vi.fn();
    render(
      <Accordion type="single" collapsible value="a" onValueChange={onValueChange}>
        <AccordionItem value="a" title="첫째">
          본문
        </AccordionItem>
        <AccordionItem value="c" title="셋째">
          본문
        </AccordionItem>
      </Accordion>
    );
    await userEvent.click(screen.getByRole('button', { name: '셋째' }));
    expect(onValueChange).toHaveBeenCalledWith('c');
    await userEvent.click(screen.getByRole('button', { name: '첫째' }));
    expect(onValueChange).toHaveBeenCalledWith('');
  });
});

describe('Breadcrumb', () => {
  it('renders links and marks the last item as the current page', () => {
    render(
      <Breadcrumb
        items={[
          { label: '홈', href: '/' },
          { label: '프로젝트', href: '/projects' },
          { label: '평면도' },
        ]}
      />
    );
    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '홈' })).toHaveAttribute('href', '/');
    const current = screen.getByText('평면도');
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveClass('lk-breadcrumb-current');
    expect(screen.queryByRole('link', { name: '평면도' })).not.toBeInTheDocument();
  });

  it('renders separators as decorative and honors a custom separator', () => {
    const { container } = render(
      <Breadcrumb
        separator=">"
        items={[
          { label: '홈', href: '/' },
          { label: '도면', href: '/drawings' },
          { label: '평면도' },
        ]}
      />
    );
    const separators = container.querySelectorAll('.lk-breadcrumb-separator');
    expect(separators).toHaveLength(2);
    separators.forEach((separator) => {
      expect(separator).toHaveTextContent('>');
      expect(separator).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('uses a button for onClick-only items and honors explicit current', async () => {
    const onClick = vi.fn();
    render(
      <Breadcrumb
        items={[
          { label: '홈', onClick },
          { label: '도면', href: '/drawings', current: true },
          { label: '평면도', href: '/drawings/plan' },
        ]}
      />
    );
    await userEvent.click(screen.getByRole('button', { name: '홈' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('도면')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: '평면도' })).toBeInTheDocument();
  });
});

describe('Progress', () => {
  it('exposes clamped aria values and the percentage', () => {
    const { rerender } = render(
      <Progress value={40} label="도면 업로드" showValue />
    );
    const bar = screen.getByRole('progressbar', { name: '도면 업로드' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(screen.getByText('40%')).toHaveClass('lk-progress-value');
    expect(bar.querySelector('.lk-progress-bar')).toHaveStyle({
      width: '40%',
    });

    rerender(<Progress value={150} max={100} ariaLabel="진행률" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '100'
    );
  });

  it('omits aria-valuenow when indeterminate', () => {
    const { container, rerender } = render(<Progress indeterminate />);
    const bar = screen.getByRole('progressbar', { name: '진행률' });
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(container.querySelector('.lk-progress')).toHaveClass(
      'lk-progress--indeterminate'
    );

    rerender(<Progress />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute(
      'aria-valuenow'
    );
  });

  it('applies variant and size classes', () => {
    const { container } = render(
      <Progress value={3} max={12} variant="dashed" size="lg" />
    );
    expect(container.querySelector('.lk-progress')).toHaveClass(
      'lk-progress--dashed',
      'lk-progress--lg'
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuemax',
      '12'
    );
  });
});

describe('Spinner', () => {
  it('announces loading with role=status and the default label', () => {
    const { container } = render(<Spinner />);
    expect(screen.getByRole('status', { name: '로딩 중' })).toHaveClass(
      'lk-spinner-wrap'
    );
    expect(container.querySelector('.lk-spinner')).toHaveClass(
      'lk-spinner--default',
      'lk-spinner--md'
    );
  });

  it('supports variant, numeric size, and a visible label', () => {
    const { container } = render(
      <Spinner variant="double" size={32} label="불러오는 중" showLabel />
    );
    expect(screen.getByRole('status', { name: '불러오는 중' })).toBeInTheDocument();
    const square = container.querySelector('.lk-spinner');
    expect(square).toHaveClass('lk-spinner--double');
    expect(square).toHaveStyle({ width: '32px', height: '32px' });
    expect(screen.getByText('불러오는 중')).toHaveClass('lk-spinner-label');
  });

  it('renders decoratively when label is null', () => {
    const { container } = render(<Spinner label={null} />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(container.querySelector('.lk-spinner-wrap')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });
});
