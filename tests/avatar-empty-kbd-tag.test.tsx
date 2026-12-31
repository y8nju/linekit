import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Avatar, AvatarGroup } from '../src/components/Avatar.js';
import { Empty } from '../src/components/Empty.js';
import { Kbd } from '../src/components/Kbd.js';
import { Tag } from '../src/components/Tag.js';

describe('Avatar', () => {
  it('derives initials from the first and last words of name', () => {
    const { container, rerender } = render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toHaveClass(
      'lk-avatar',
      'lk-avatar--default',
      'lk-avatar--md'
    );
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('AL');

    rerender(<Avatar name="최윤주" />);
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('최');

    rerender(<Avatar name="Grace Brewster Hopper" />);
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('GH');
  });

  it('prefers explicit initials, then icon, then children', () => {
    const { container, rerender } = render(
      <Avatar name="Ada Lovelace" initials="LK" />
    );
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('LK');

    rerender(
      <Avatar name="Ada Lovelace" initials="LK" icon={<span>icon</span>} />
    );
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('icon');

    rerender(
      <Avatar name="Ada Lovelace" icon={<span>icon</span>}>
        <span>child</span>
      </Avatar>
    );
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('child');
  });

  it('applies variant, named size, and numeric size', () => {
    const { container, rerender } = render(
      <Avatar name="Ada Lovelace" variant="double" size="xl" />
    );
    expect(container.querySelector('.lk-avatar')).toHaveClass(
      'lk-avatar--double',
      'lk-avatar--xl'
    );

    rerender(<Avatar name="Ada Lovelace" size={44} />);
    const avatar = container.querySelector('.lk-avatar');
    expect(avatar).not.toHaveClass('lk-avatar--md');
    expect(avatar).toHaveStyle({ width: '44px', height: '44px' });
  });

  it('announces status as part of the accessible name', () => {
    const { container, rerender } = render(
      <Avatar name="Ada Lovelace" status="online" />
    );
    expect(
      screen.getByRole('img', { name: 'Ada Lovelace, 온라인' })
    ).toBeInTheDocument();
    expect(container.querySelector('.lk-avatar-status')).toHaveClass(
      'lk-avatar-status--online'
    );
    expect(container.querySelector('.lk-avatar-status')).toHaveAttribute(
      'aria-hidden',
      'true'
    );

    rerender(
      <Avatar name="Ada Lovelace" status="busy" statusLabel="busy" />
    );
    expect(
      screen.getByRole('img', { name: 'Ada Lovelace, busy' })
    ).toBeInTheDocument();
    expect(container.querySelector('.lk-avatar-status')).toHaveClass(
      'lk-avatar-status--busy'
    );
  });

  it('lets alt win over aria-label and name, and hides decorative avatars', () => {
    const { container, rerender } = render(
      <Avatar name="Ada Lovelace" aria-label="ignored" alt="프로필" />
    );
    expect(screen.getByRole('img', { name: '프로필' })).toBeInTheDocument();

    rerender(<Avatar initials="AL" alt="" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('.lk-avatar')).toHaveAttribute(
      'aria-hidden',
      'true'
    );

    rerender(<Avatar initials="AL" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('.lk-avatar-face')).toHaveTextContent('AL');
  });

  it('renders a hollow fallback frame with no name, initials, or icon', () => {
    const { container } = render(<Avatar alt="게스트" />);
    expect(container.querySelector('.lk-avatar-fallback')).toBeInTheDocument();
  });
});

describe('AvatarGroup', () => {
  it('overlaps children, propagates size/variant, and collapses past max', () => {
    const { container } = render(
      <AvatarGroup size="lg" variant="soft" max={2} aria-label="참여자">
        <Avatar name="최윤주" />
        <Avatar name="Ada Lovelace" size="sm" />
        <Avatar name="Grace Hopper" />
        <Avatar name="Alan Turing" />
      </AvatarGroup>
    );
    expect(screen.getByRole('group', { name: '참여자' })).toHaveClass(
      'lk-avatar-group',
      'lk-avatar-group--lg'
    );
    const avatars = container.querySelectorAll('.lk-avatar');
    expect(avatars).toHaveLength(3);
    // Group size/variant propagate only where the child left them unset.
    expect(avatars[0]).toHaveClass('lk-avatar--lg', 'lk-avatar--soft');
    expect(avatars[1]).toHaveClass('lk-avatar--sm', 'lk-avatar--soft');
    // Earlier avatars stack above later ones.
    expect(avatars[0]).toHaveStyle({ zIndex: '2' });
    expect(avatars[1]).toHaveStyle({ zIndex: '1' });
    // Overflow avatar.
    expect(screen.getByRole('img', { name: '2명 더 있음' })).toHaveClass(
      'lk-avatar--dashed',
      'lk-avatar--lg'
    );
    expect(avatars[2]).toHaveTextContent('+2');
    expect(screen.queryByRole('img', { name: 'Grace Hopper' })).not.toBeInTheDocument();
  });

  it('shows every child without max and localizes the overflow label', () => {
    const { container, rerender } = render(
      <AvatarGroup>
        <Avatar name="최윤주" />
        <Avatar name="Ada Lovelace" />
      </AvatarGroup>
    );
    expect(container.querySelectorAll('.lk-avatar')).toHaveLength(2);

    rerender(
      <AvatarGroup max={1} overflowLabel={(count) => `${count} more people`}>
        <Avatar name="최윤주" />
        <Avatar name="Ada Lovelace" />
        <Avatar name="Grace Hopper" />
      </AvatarGroup>
    );
    expect(
      screen.getByRole('img', { name: '2 more people' })
    ).toBeInTheDocument();
  });
});

describe('Empty', () => {
  it('renders the default title and dashed square frame icon', () => {
    const { container } = render(<Empty />);
    expect(container.querySelector('.lk-empty')).toHaveClass(
      'lk-empty--default',
      'lk-empty--md'
    );
    expect(screen.getByText('표시할 항목이 없습니다.')).toHaveClass(
      'lk-empty-title'
    );
    expect(container.querySelector('.lk-empty-icon-frame')).toBeInTheDocument();
    expect(container.querySelector('.lk-empty-icon')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('renders title, description, and action slots', async () => {
    const onClick = vi.fn();
    render(
      <Empty
        variant="dashed"
        size="sm"
        title="검색 결과가 없습니다."
        description="다른 검색어로 다시 시도해 보세요."
        action={
          <button type="button" onClick={onClick}>
            초기화
          </button>
        }
      />
    );
    expect(screen.getByText('검색 결과가 없습니다.')).toBeInTheDocument();
    expect(
      screen.getByText('다른 검색어로 다시 시도해 보세요.')
    ).toHaveClass('lk-empty-description');
    await userEvent.click(screen.getByRole('button', { name: '초기화' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('uses children as the description and hides null icon/title', () => {
    const { container } = render(
      <Empty icon={null} title={null}>
        아직 댓글이 없습니다.
      </Empty>
    );
    expect(container.querySelector('.lk-empty-icon')).not.toBeInTheDocument();
    expect(container.querySelector('.lk-empty-title')).not.toBeInTheDocument();
    expect(screen.getByText('아직 댓글이 없습니다.')).toHaveClass(
      'lk-empty-description'
    );
  });

  it('renders a custom icon instead of the default frame', () => {
    const { container } = render(
      <Empty icon={<span>custom-icon</span>} title="비어 있음" />
    );
    expect(screen.getByText('custom-icon')).toBeInTheDocument();
    expect(container.querySelector('.lk-empty-icon-frame')).not.toBeInTheDocument();
  });
});

describe('Kbd', () => {
  it('renders a single key from children as a kbd element', () => {
    const { container } = render(<Kbd>Esc</Kbd>);
    const cap = screen.getByText('Esc');
    expect(cap.tagName).toBe('KBD');
    expect(cap).toHaveClass('lk-kbd', 'lk-kbd--default', 'lk-kbd--md');
    expect(container.querySelector('.lk-kbd-group')).toBeInTheDocument();
    expect(container.querySelector('.lk-kbd-separator')).not.toBeInTheDocument();
  });

  it('renders a combination from keys with separators', () => {
    const { container } = render(<Kbd keys={['Ctrl', 'Shift', 'P']} />);
    const caps = container.querySelectorAll('kbd.lk-kbd');
    expect(caps).toHaveLength(3);
    expect(caps[0]).toHaveTextContent('Ctrl');
    expect(caps[2]).toHaveTextContent('P');
    const separators = container.querySelectorAll('.lk-kbd-separator');
    expect(separators).toHaveLength(2);
    separators.forEach((separator) => {
      expect(separator).toHaveTextContent('+');
      expect(separator).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('supports a hidden separator, variant, and size', () => {
    const { container } = render(
      <Kbd keys={['⌘', 'K']} separator={null} variant="dashed" size="sm" />
    );
    expect(container.querySelector('.lk-kbd-separator')).not.toBeInTheDocument();
    container.querySelectorAll('kbd.lk-kbd').forEach((cap) => {
      expect(cap).toHaveClass('lk-kbd--dashed', 'lk-kbd--sm');
    });
    expect(container.querySelector('.lk-kbd-group')).toHaveClass(
      'lk-kbd-group--sm'
    );
  });
});

describe('Tag', () => {
  it('renders a static label with variant and size classes', () => {
    const { container } = render(
      <Tag variant="dashed" size="lg">
        검토 중
      </Tag>
    );
    expect(container.querySelector('.lk-tag')).toHaveClass(
      'lk-tag--dashed',
      'lk-tag--lg'
    );
    expect(screen.getByText('검토 중')).toHaveClass('lk-tag-text');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onClose from the close button without triggering the tag onClick', async () => {
    const onClose = vi.fn();
    const onClick = vi.fn();
    render(
      <Tag closable onClose={onClose} onClick={onClick}>
        평면도
      </Tag>
    );
    await userEvent.click(
      screen.getByRole('button', { name: '평면도 태그 닫기' })
    );
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
    // The tag does not hide itself; the host updates the list.
    expect(screen.getByText('평면도')).toBeInTheDocument();
  });

  it('shows the close button when only onClose is given and honors closeLabel', async () => {
    const onClose = vi.fn();
    render(
      <Tag onClose={onClose} closeLabel="Close floor plan tag">
        Floor plan
      </Tag>
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Close floor plan tag' })
    );
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('toggles aria-pressed and the checked class when uncontrolled', async () => {
    const onCheckedChange = vi.fn();
    const { container } = render(
      <Tag checkable onCheckedChange={onCheckedChange}>
        구조
      </Tag>
    );
    const toggle = screen.getByRole('button', { name: '구조' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('.lk-tag')).toHaveClass('lk-tag--checkable');
    expect(container.querySelector('.lk-tag')).not.toHaveClass('lk-tag--checked');
    expect(container.querySelector('.lk-tag-marker')).toBeInTheDocument();

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.lk-tag')).toHaveClass('lk-tag--checked');
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('respects controlled checked and defaultChecked', async () => {
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Tag checked={false} onCheckedChange={onCheckedChange}>
        설비
      </Tag>
    );
    const toggle = screen.getByRole('button', { name: '설비' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    // Controlled: state only changes when the host re-renders.
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    rerender(<Tag key="uncontrolled" defaultChecked>전기</Tag>);
    expect(screen.getByRole('button', { name: '전기' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('disables the toggle and close buttons', async () => {
    const onCheckedChange = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <Tag
        checkable
        closable
        disabled
        onCheckedChange={onCheckedChange}
        onClose={onClose}
      >
        구조
      </Tag>
    );
    expect(container.querySelector('.lk-tag')).toHaveClass('lk-tag--disabled');
    expect(screen.getByRole('button', { name: '구조' })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: '구조 태그 닫기' })
    ).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: '구조' }));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
