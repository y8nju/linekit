import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardFooter,
  CardHeader,
  CardTitle,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  cardDesc: (variant: string) => string;
  open: string;
  paddingDesc: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: '각진 박스 프레임과 헤더·본문·푸터 슬롯으로 구성합니다. 배경 채움 없이 외곽선의 종류만 바뀝니다.',
    cardDesc: (variant) => `variant="${variant}" 카드입니다.`,
    open: '열기',
    paddingDesc: 'padding="lg" — none / sm / md / lg 단계가 있습니다.',
    rows: [
      ['variant', "'default' | 'strong' | 'dashed' | 'double' | 'soft'", "'default'", '외곽선의 종류'],
      ['padding', "'none' | 'sm' | 'md' | 'lg'", "'md'", '내부 여백'],
      ['슬롯', 'CardHeader / CardEyebrow / CardTitle / CardDescription / CardContent / CardFooter', '—', '각 슬롯은 div/제목 요소에 클래스만 입힌 얇은 래퍼'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'Built from a sharp box frame with header, body, and footer slots. There is no background fill — only the outline style changes.',
    cardDesc: (variant) => `A card with variant="${variant}".`,
    open: 'Open',
    paddingDesc: 'padding="lg" — sizes run none / sm / md / lg.',
    rows: [
      ['variant', "'default' | 'strong' | 'dashed' | 'double' | 'soft'", "'default'", 'Outline style'],
      ['padding', "'none' | 'sm' | 'md' | 'lg'", "'md'", 'Inner padding'],
      ['Slots', 'CardHeader / CardEyebrow / CardTitle / CardDescription / CardContent / CardFooter', '—', 'Each slot is a thin wrapper that adds classes to a div or heading element'],
    ],
  },
};

export function CardSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="card"
      no="07"
      title="Card"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          {(['default', 'strong', 'dashed', 'double', 'soft'] as const).map(
            (variant) => (
              <Card key={variant} variant={variant}>
                <CardHeader>
                  <div>
                    <CardEyebrow>CARD</CardEyebrow>
                    <CardTitle>{variant}</CardTitle>
                  </div>
                  <Badge variant="soft">{variant}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    {t.cardDesc(variant)}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="secondary">{t.open}</Button>
                </CardFooter>
              </Card>
            )
          )}
          <Card padding="lg">
            <CardContent>
              <CardDescription>
                {t.paddingDesc}
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </Demo>
      <Code>{{
        ko: `import {
  Card, CardHeader, CardEyebrow, CardTitle,
  CardDescription, CardContent, CardFooter,
} from 'linekit';

<Card variant="strong">
  <CardHeader>
    <div>
      <CardEyebrow>SHEET 01</CardEyebrow>
      <CardTitle>도면 사양서</CardTitle>
    </div>
  </CardHeader>
  <CardContent>
    <CardDescription>설명 텍스트</CardDescription>
  </CardContent>
  <CardFooter>…</CardFooter>
</Card>`,
        en: `import {
  Card, CardHeader, CardEyebrow, CardTitle,
  CardDescription, CardContent, CardFooter,
} from 'linekit';

<Card variant="strong">
  <CardHeader>
    <div>
      <CardEyebrow>SHEET 01</CardEyebrow>
      <CardTitle>Drawing specification</CardTitle>
    </div>
  </CardHeader>
  <CardContent>
    <CardDescription>Description text</CardDescription>
  </CardContent>
  <CardFooter>…</CardFooter>
</Card>`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
