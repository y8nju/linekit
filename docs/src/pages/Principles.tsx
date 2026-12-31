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
import { useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: string;
  rules: [string, string][];
  lineTypesTitle: string;
  lineTypes: [string, string, string, string, string];
}> = {
  ko: {
    title: '디자인 원칙',
    subtitle: 'Principles',
    lead: '건축 도면의 선 언어에서 가져온 엄격한 두 컬러 시스템입니다. 아래 다섯 가지 규칙이 모든 컴포넌트와 이 가이드 자체를 지배합니다.',
    rules: [
      ['두 컬러만', '화이트 배경(#FFFFFF)과 레드 계열(--lk-line, --lk-text 및 투명도 단계)만 사용합니다. 다크 테마에서는 캔버스가 니어블랙(#0A0A0A)으로 반전되고 레드가 밝아집니다. 회색 텍스트는 없습니다.'],
      ['선과 각진 박스', '채움 블록·사진·그라데이션 없이 직선, 점선, 이중선, 각진 박스 라인으로만 위계를 만듭니다.'],
      ['모서리는 0px', '모든 컴포넌트의 border-radius는 --lk-radius: 0px 로 고정됩니다.'],
      ['위계는 선의 종류로', '강조는 색을 바꾸는 대신 선 굵기(1px → 1.5px → 2px)와 종류(실선/점선/이중선)로 표현합니다.'],
      ['투명도는 단계로', '레드의 투명도 단계가 유일한 명도 축입니다. 단, 읽어야 하는 텍스트는 AA 대비를 지키는 단계까지만 옅어집니다.'],
    ],
    lineTypesTitle: '선의 종류',
    lineTypes: ['실선 default', '점선 dashed', '점 dotted', '이중선 double', '연한 선 soft'],
  },
  en: {
    title: 'Design Principles',
    subtitle: '디자인 원칙',
    lead: 'A strict two-color system drawn from the line language of architectural drawings. The five rules below govern every component — and this guide itself.',
    rules: [
      ['Two colors only', 'Only a white background (#FFFFFF) and the red family (--lk-line, --lk-text, and their opacity steps). In the dark theme the canvas inverts to near-black (#0A0A0A) and the red brightens. There is no gray text.'],
      ['Lines and sharp boxes', 'Hierarchy comes only from solid, dashed, and double lines and sharp box outlines — no filled blocks, photos, or gradients.'],
      ['Corners are 0px', 'Every component has its border-radius fixed at --lk-radius: 0px.'],
      ['Hierarchy by line type', 'Emphasis is expressed through line weight (1px → 1.5px → 2px) and line type (solid / dashed / double), not by changing color.'],
      ['Opacity in steps', 'Steps of red opacity are the only value axis. Text that must be read, however, only fades to steps that keep AA contrast.'],
    ],
    lineTypesTitle: 'Line types',
    lineTypes: ['Solid (default)', 'Dashed', 'Dotted', 'Double', 'Soft'],
  },
};

export function Principles() {
  const t = useStrings(STRINGS);
  return (
    <Section id="principles" no="03" title={t.title} en={t.subtitle} lead={t.lead}>
      <div className="g-grid-2">
        {t.rules.map(([title, desc], i) => (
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
              <CardTitle>{t.lineTypesTitle}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="g-stack">
              <Divider variant="default" spacing="none" label={t.lineTypes[0]} />
              <Divider variant="dashed" spacing="none" label={t.lineTypes[1]} />
              <Divider variant="dotted" spacing="none" label={t.lineTypes[2]} />
              <Divider variant="double" spacing="none" label={t.lineTypes[3]} />
              <Divider variant="soft" spacing="none" label={t.lineTypes[4]} />
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
