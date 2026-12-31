import {
  Kbd,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  sentenceBefore: string;
  sentenceAfter: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '키보드 키를 아래쪽 선이 굵은 각진 키캡으로 표시합니다. 키 하나는 children으로, 조합키는 keys 배열로 나열하면 구분자와 함께 <kbd> 요소로 렌더링됩니다.',
    sentenceBefore: '저장하려면',
    sentenceAfter: '를 누르세요.',
    props: [
      ['keys', 'ReactNode[]', '—', '조합키. 항목마다 <kbd> 하나, 구분자로 연결. children보다 우선'],
      ['separator', 'ReactNode | null', "'+'", '키 사이 구분자. null이면 숨김, 장식용(aria-hidden)'],
      ['variant', "'default' | 'dashed' | 'soft'", "'default'", '키캡 선의 종류'],
      ['size', "'sm' | 'md'", "'md'", '키캡 크기'],
      ['children', 'ReactNode', '—', '키 하나의 라벨'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A keyboard key as a sharp key cap with a heavier bottom edge. A single key goes in children; a combination goes in the keys array and renders one <kbd> per key, joined by a separator.',
    sentenceBefore: 'Press',
    sentenceAfter: 'to save.',
    props: [
      ['keys', 'ReactNode[]', '—', 'Key combination; one <kbd> per entry, joined by the separator. Wins over children'],
      ['separator', 'ReactNode | null', "'+'", 'Separator between keys. null hides it; decorative (aria-hidden)'],
      ['variant', "'default' | 'dashed' | 'soft'", "'default'", 'Line style of each key cap'],
      ['size', "'sm' | 'md'", "'md'", 'Key cap size'],
      ['children', 'ReactNode', '—', 'Label of a single key'],
    ],
  },
};

export function KbdSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="kbd"
      no="35"
      title="Kbd"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <p style={{ margin: 0 }}>
            {t.sentenceBefore} <Kbd keys={['⌘', 'S']} /> {t.sentenceAfter}
          </p>
          <div className="g-row">
            <Kbd keys={['Ctrl', 'Shift', 'P']} />
            <Kbd keys={['⌘', 'K']} separator={null} />
            <Kbd>Esc</Kbd>
            <Kbd>Enter</Kbd>
          </div>
          <div className="g-row">
            <Kbd size="sm" keys={['⌘', 'S']} />
            <Kbd size="md" keys={['⌘', 'S']} />
            <Kbd variant="dashed">Tab</Kbd>
            <Kbd variant="soft">Space</Kbd>
          </div>
        </div>
      </Demo>
      <Code>{`import { Kbd } from 'linekit';

<Kbd keys={['⌘', 'S']} />
<Kbd keys={['Ctrl', 'Shift', 'P']} />
<Kbd>Esc</Kbd>
<Kbd size="sm" variant="dashed">Tab</Kbd>`}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
