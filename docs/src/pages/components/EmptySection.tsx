import {
  Button,
  Empty,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  title: string;
  description: string;
  action: string;
  dashedTitle: string;
  dashedDescription: string;
  smallTitle: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '데이터가 없을 때의 빈 상태를 프레임으로 보여줍니다. 기본 아이콘은 안쪽 사각이 그려진 파선 사각 프레임이고, title/description/action 슬롯을 채울 수 있습니다. 정적인 표시이므로, 알려야 하는 상황이면 호스트 앱의 live 영역 안에 넣으세요.',
    title: '표시할 항목이 없습니다.',
    description: '조건에 맞는 도면이 없습니다. 필터를 바꾸거나 새 도면을 추가해 보세요.',
    action: '새 도면 추가',
    dashedTitle: '검색 결과가 없습니다.',
    dashedDescription: '다른 검색어로 다시 시도해 보세요.',
    smallTitle: '댓글이 없습니다.',
    props: [
      ['icon', 'ReactNode | null', '파선 사각 프레임', '제목 위 아이콘 슬롯. null이면 숨김, 장식용(aria-hidden)'],
      ['title', 'ReactNode | null', "'표시할 항목이 없습니다.'", '제목 줄. null이면 제목 없음'],
      ['description', 'ReactNode', '—', '제목 아래 보조 텍스트. 생략하면 children 사용'],
      ['action', 'ReactNode', '—', '설명 아래 액션 슬롯 (예: Button)'],
      ['variant', "'default' | 'dashed'", "'default'", '프레임 선의 종류'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '여백과 글자 크기'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'An empty state drawn as a frame. The default icon is a dashed square frame with a smaller square inside it; fill the title, description, and action slots as needed. It is purely presentational — put it inside a live region in the host app if it must announce itself.',
    title: 'Nothing to show yet.',
    description: 'No drawings match these filters. Change the filters or add a new drawing.',
    action: 'Add a drawing',
    dashedTitle: 'No search results.',
    dashedDescription: 'Try a different search term.',
    smallTitle: 'No comments yet.',
    props: [
      ['icon', 'ReactNode | null', 'Dashed square frame', 'Icon slot above the title. null hides it; decorative (aria-hidden)'],
      ['title', 'ReactNode | null', "'No items to display.'", 'Heading line. null renders no title'],
      ['description', 'ReactNode', '—', 'Supporting text under the title; children is used when omitted'],
      ['action', 'ReactNode', '—', 'Action slot under the description, e.g. a Button'],
      ['variant', "'default' | 'dashed'", "'default'", 'Line style of the frame'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Padding and type scale'],
    ],
  },
};

export function EmptySection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="empty"
      no="33"
      title="Empty"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <Empty
            title={t.title}
            description={t.description}
            action={<Button variant="dashed" size="sm">{t.action}</Button>}
          />
          <div className="g-grid-2">
            <Empty
              variant="dashed"
              title={t.dashedTitle}
              description={t.dashedDescription}
            />
            <Empty size="sm" title={t.smallTitle} />
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Button, Empty } from 'linekit';

<Empty
  title="표시할 항목이 없습니다."
  description="조건에 맞는 도면이 없습니다."
  action={<Button variant="dashed" size="sm">새 도면 추가</Button>}
/>
<Empty variant="dashed" title="검색 결과가 없습니다." />
<Empty size="sm" title="댓글이 없습니다." />`,
        en: `import { Button, Empty } from 'linekit';

<Empty
  title="No items to display."
  description="No drawings match the conditions."
  action={<Button variant="dashed" size="sm">Add a drawing</Button>}
/>
<Empty variant="dashed" title="No search results." />
<Empty size="sm" title="No comments." />`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
