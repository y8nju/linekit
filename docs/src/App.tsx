import { useEffect, useState } from 'react';
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { Button } from 'linekit';
import { ALL_ROUTES, NAV, routeByLegacyId, routeByPath } from './routes';
import { useLanguage, useStrings, type Lang, type Localized } from './i18n';
import { useTheme } from './theme';
import { Home } from './pages/Home';
import { GettingStarted } from './pages/GettingStarted';
import { Principles } from './pages/Principles';
import { Tokens } from './pages/Tokens';
import { Accessibility } from './pages/Accessibility';
import { NotFound } from './pages/NotFound';
import { ButtonSection } from './pages/components/ButtonSection';
import { CardSection } from './pages/components/CardSection';
import { BadgeSection } from './pages/components/BadgeSection';
import { InputSection } from './pages/components/InputSection';
import { SelectSection } from './pages/components/SelectSection';
import { TextareaSection } from './pages/components/TextareaSection';
import { CheckboxSection } from './pages/components/CheckboxSection';
import { SwitchSection } from './pages/components/SwitchSection';
import { RadioGroupSection } from './pages/components/RadioGroupSection';
import { TabsSection } from './pages/components/TabsSection';
import { TableSection } from './pages/components/TableSection';
import { ModalSection } from './pages/components/ModalSection';
import { ToastSection } from './pages/components/ToastSection';
import { AlertSection } from './pages/components/AlertSection';
import { TooltipSection } from './pages/components/TooltipSection';
import { PaginationSection } from './pages/components/PaginationSection';
import { DividerSection } from './pages/components/DividerSection';
import { SkeletonSection } from './pages/components/SkeletonSection';

const COMPONENT_PAGES: Record<string, () => React.JSX.Element> = {
  button: ButtonSection,
  card: CardSection,
  badge: BadgeSection,
  input: InputSection,
  select: SelectSection,
  textarea: TextareaSection,
  checkbox: CheckboxSection,
  switch: SwitchSection,
  'radio-group': RadioGroupSection,
  tabs: TabsSection,
  table: TableSection,
  modal: ModalSection,
  toast: ToastSection,
  alert: AlertSection,
  tooltip: TooltipSection,
  pagination: PaginationSection,
  divider: DividerSection,
  skeleton: SkeletonSection,
};

const STRINGS: Localized<{
  notFoundTitle: string;
  pageNavLabel: string;
  prev: string;
  next: string;
  menu: string;
  closeMenu: string;
  brandSub: [string, string];
  navLabel: string;
  languageLabel: string;
  themeToDark: string;
  themeToLight: string;
}> = {
  ko: {
    notFoundTitle: '페이지를 찾을 수 없습니다 — linekit',
    pageNavLabel: '이전/다음 페이지',
    prev: '← 이전',
    next: '다음 →',
    menu: '메뉴',
    closeMenu: '메뉴 닫기',
    brandSub: ['White + Red 두 컬러', 'React 컴포넌트 라이브러리'],
    navLabel: '가이드 목차',
    languageLabel: '언어 선택',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
  },
  en: {
    notFoundTitle: 'Page not found — linekit',
    pageNavLabel: 'Previous / next page',
    prev: '← Previous',
    next: 'Next →',
    menu: 'Menu',
    closeMenu: 'Close menu',
    brandSub: ['White + Red, two colors only', 'React component library'],
    navLabel: 'Guide contents',
    languageLabel: 'Language',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
  },
};

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const t = useStrings(STRINGS);
  const options: { value: Lang; label: string }[] = [
    { value: 'ko', label: 'KO' },
    { value: 'en', label: 'EN' },
  ];
  return (
    <div className="g-lang-toggle" role="group" aria-label={t.languageLabel}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={lang === option.value ? 'is-active' : undefined}
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** Half-filled circle (contrast) icon, drawn as inline SVG. */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const t = useStrings(STRINGS);
  const label = theme === 'dark' ? t.themeToLight : t.themeToDark;
  return (
    <button
      type="button"
      className="g-theme-toggle"
      aria-label={label}
      title={label}
      aria-pressed={theme === 'dark'}
      onClick={toggleTheme}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}

function GuideControls() {
  return (
    <div className="g-controls">
      <LanguageToggle />
      <ThemeToggle />
    </div>
  );
}

function ComponentPage() {
  const { name } = useParams();
  const Page = name ? COMPONENT_PAGES[name] : undefined;
  if (!Page) return <NotFound />;
  return <Page />;
}

/** Scroll to top and sync the document title on every route change. */
function RouteEffects() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const t = useStrings(STRINGS);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    document.title = routeByPath(pathname)?.title[lang] ?? t.notFoundTitle;
  }, [pathname, lang, t]);
  return null;
}

/**
 * Old single-page guide links used hash anchors (#button). Redirect them to
 * the routed equivalent so shared links keep working.
 */
function LegacyHashRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const route = id ? routeByLegacyId(id) : undefined;
    if (route) {
      navigate(route.path, { replace: true });
    }
  }, [navigate]);
  return null;
}

function PageNav() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  const t = useStrings(STRINGS);
  const index = ALL_ROUTES.findIndex((route) => route.path === pathname);
  if (index < 0) return null;
  const prev = ALL_ROUTES[index - 1];
  const next = ALL_ROUTES[index + 1];
  return (
    <nav className="g-page-nav" aria-label={t.pageNavLabel}>
      {prev ? (
        <Link to={prev.path} className="g-page-nav-link">
          <span className="g-page-nav-dir">{t.prev}</span>
          <span>{prev.label[lang]}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={next.path} className="g-page-nav-link is-next">
          <span className="g-page-nav-dir">{t.next}</span>
          <span>{next.label[lang]}</span>
        </Link>
      )}
    </nav>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const { lang } = useLanguage();
  const t = useStrings(STRINGS);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="g-layout">
      <RouteEffects />
      <LegacyHashRedirect />

      <div className="g-topbar">
        <Link className="g-topbar-brand" to="/" onClick={() => setNavOpen(false)}>
          linekit
        </Link>
        <GuideControls />
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={navOpen}
          aria-controls="guide-nav"
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? t.closeMenu : t.menu}
        </Button>
      </div>

      {navOpen && (
        <button
          type="button"
          className="g-scrim"
          aria-label={t.closeMenu}
          onClick={() => setNavOpen(false)}
        />
      )}

      <aside className={`g-sidebar${navOpen ? ' is-open' : ''}`}>
        <Link className="g-brand" to="/" onClick={() => setNavOpen(false)}>
          <span className="g-brand-name">linekit</span>
        </Link>
        <p className="g-brand-sub">
          {t.brandSub[0]}
          <br />
          {t.brandSub[1]}
        </p>
        <GuideControls />
        <nav id="guide-nav" className="g-nav" aria-label={t.navLabel}>
          {NAV.map((group) => (
            <div key={group.title.en} className="g-nav-group">
              <div className="g-nav-group-title">{group.title[lang]}</div>
              {group.items.map((item) => {
                const counter = ALL_ROUTES.indexOf(item) + 1;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                    onClick={() => setNavOpen(false)}
                  >
                    <span>{item.label[lang]}</span>
                    <span className="g-nav-no">
                      {String(counter).padStart(2, '0')}
                    </span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <main className="g-main" id="top">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/principles" element={<Principles />} />
          <Route path="/tokens" element={<Tokens />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/components/:name" element={<ComponentPage />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <PageNav />

        <footer className="g-footer">
          <span>LINEKIT — WHITE + RED</span>
          <span>
            <a href="https://github.com/y8nju/linekit">GitHub</a> · MIT License
          </span>
        </footer>
      </main>
    </div>
  );
}
