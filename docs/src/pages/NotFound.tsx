import { Link } from 'react-router-dom';
import { Button } from 'linekit';
import { Section } from '../components/Section';

export function NotFound() {
  return (
    <Section
      id="not-found"
      no="404"
      title="페이지를 찾을 수 없습니다"
      en="Not Found"
      lead="주소가 바뀌었거나 존재하지 않는 가이드 페이지입니다."
    >
      <Link to="/">
        <Button>시작하기로 돌아가기</Button>
      </Link>
    </Section>
  );
}
