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
import { Code, Demo, PropsTable, Section } from '../../components/Section';

export function CardSection() {
  return (
    <Section
      id="card"
      no="06"
      title="Card"
      en="Component"
      lead="각진 박스 프레임과 헤더·본문·푸터 슬롯으로 구성합니다. 배경 채움 없이 외곽선의 종류만 바뀝니다."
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
                    variant="{variant}" 카드입니다.
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="secondary">열기</Button>
                </CardFooter>
              </Card>
            )
          )}
          <Card padding="lg">
            <CardContent>
              <CardDescription>
                padding="lg" — none / sm / md / lg 단계가 있습니다.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </Demo>
      <Code>{`import {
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
</Card>`}</Code>
      <PropsTable
        rows={[
          ['variant', "'default' | 'strong' | 'dashed' | 'double' | 'soft'", "'default'", '외곽선의 종류'],
          ['padding', "'none' | 'sm' | 'md' | 'lg'", "'md'", '내부 여백'],
          ['슬롯', 'CardHeader / CardEyebrow / CardTitle / CardDescription / CardContent / CardFooter', '—', '각 슬롯은 div/제목 요소에 클래스만 입힌 얇은 래퍼'],
        ]}
      />
    </Section>
  );
}
