import { Link } from 'react-router-dom';
import { Button } from 'linekit';
import { Section } from '../components/Section';
import { useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: string;
  back: string;
}> = {
  ko: {
    title: '페이지를 찾을 수 없습니다',
    subtitle: 'Not Found',
    lead: '주소가 바뀌었거나 존재하지 않는 가이드 페이지입니다.',
    back: '시작하기로 돌아가기',
  },
  en: {
    title: 'Page not found',
    subtitle: '페이지를 찾을 수 없습니다',
    lead: 'This guide page has moved or does not exist.',
    back: 'Back to Getting Started',
  },
};

export function NotFound() {
  const t = useStrings(STRINGS);
  return (
    <Section id="not-found" no="404" title={t.title} en={t.subtitle} lead={t.lead}>
      <Link to="/">
        <Button>{t.back}</Button>
      </Link>
    </Section>
  );
}
