import {
  Card,
  CardContent,
  CardDescription,
  CardEyebrow,
  CardHeader,
  CardTitle,
  Divider,
} from 'linekit';
import { Section } from '../components/Section';

export function Principles() {
  const rules: [string, string][] = [
    ['두 컬러만', '화이트 배경(#FFFFFF)과 레드 계열(--lk-line, --lk-text 및 투명도 단계)만 사용합니다. 검정·회색 텍스트는 없습니다.'],
    ['선과 각진 박스', '채움 블록·사진·그라데이션 없이 직선, 점선, 이중선, 각진 박스 라인으로만 위계를 만듭니다.'],
    ['모서리는 0px', '모든 컴포넌트의 border-radius는 --lk-radius: 0px 로 고정됩니다.'],
    ['위계는 선의 종류로', '강조는 색을 바꾸는 대신 선 굵기(1px → 1.5px → 2px)와 종류(실선/점선/이중선)로 표현합니다.'],
    ['투명도는 단계로', '레드의 투명도 단계가 유일한 명도 축입니다. 단, 읽어야 하는 텍스트는 AA 대비를 지키는 단계까지만 옅어집니다.'],
  ];
  return (
    <Section
      id="principles"
      no="03"
      title="디자인 원칙"
      en="Principles"
      lead="건축 도면의 선 언어에서 가져온 엄격한 두 컬러 시스템입니다. 아래 다섯 가지 규칙이 모든 컴포넌트와 이 가이드 자체를 지배합니다."
    >
      <div className="g-grid-2">
        {rules.map(([title, desc], i) => (
          <Card key={title} variant={i === 0 ? 'double' : 'default'}>
            <CardHeader>
              <div>
                <CardEyebrow>RULE {String(i + 1).padStart(2, '0')}</CardEyebrow>
                <CardTitle>{title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
        <Card variant="dashed">
          <CardHeader>
            <div>
              <CardEyebrow>LINE TYPES</CardEyebrow>
              <CardTitle>선의 종류</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="g-stack">
              <Divider variant="default" spacing="none" label="실선 default" />
              <Divider variant="dashed" spacing="none" label="점선 dashed" />
              <Divider variant="dotted" spacing="none" label="점 dotted" />
              <Divider variant="double" spacing="none" label="이중선 double" />
              <Divider variant="soft" spacing="none" label="연한 선 soft" />
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
