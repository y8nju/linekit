import { Badge } from 'linekit';
import { GettingStarted } from './GettingStarted';

export function Home() {
  return (
    <>
      <div className="g-hero">
        <p className="g-hero-eyebrow">Two-Color Line Design System</p>
        <h1>
          흰 종이 위에,
          <br />
          붉은 선만으로.
        </h1>
        <p>
          linekit은 화이트 배경 위에 레드 직선·점선·이중선·각진 박스 라인만으로
          구성하는 엄격한 두 컬러 디자인 시스템이자, 런타임 의존성 0개의 React
          컴포넌트 라이브러리입니다. 이 가이드의 모든 예제는 실제 컴포넌트로
          렌더링됩니다.
        </p>
        <div className="g-hero-meta">
          <Badge variant="double" marker numeric>v0.1.0</Badge>
          <Badge variant="dashed">컴포넌트 18종</Badge>
          <Badge>의존성 0개</Badge>
          <Badge>React ≥ 18</Badge>
          <Badge variant="soft">MIT</Badge>
        </div>
      </div>

      <GettingStarted />
    </>
  );
}
