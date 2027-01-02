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
import { useLanguage, useStrings, type Localized } from './i18n';
import { useTheme } from './theme';
import { Home } from './pages/Home';
import { GettingStarted } from './pages/GettingStarted';
import { Principles } from './pages/Principles';
import { Tokens } from './pages/Tokens';
import { Accessibility } from './pages/Accessibility';
import { Icons } from './pages/Icons';
import { NotFound } from './pages/NotFound';
import { ExamplesIndex } from './pages/examples/ExamplesIndex';
import { DashboardExample } from './pages/examples/DashboardExample';
import { LoginExample } from './pages/examples/LoginExample';
import { SettingsExample } from './pages/examples/SettingsExample';
import { ProductsExample } from './pages/examples/ProductsExample';
import { BoardExample } from './pages/examples/BoardExample';
import { CheckoutExample } from './pages/examples/CheckoutExample';
import { ThemePlaygroundExample } from './pages/examples/ThemePlaygroundExample';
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
import { AccordionSection } from './pages/components/AccordionSection';
import { BreadcrumbSection } from './pages/components/BreadcrumbSection';
import { ProgressSection } from './pages/components/ProgressSection';
import { SpinnerSection } from './pages/components/SpinnerSection';
import { DrawerSection } from './pages/components/DrawerSection';
import { DropdownMenuSection } from './pages/components/DropdownMenuSection';
import { PopoverSection } from './pages/components/PopoverSection';
import { SliderSection } from './pages/components/SliderSection';
import { AvatarSection } from './pages/components/AvatarSection';
import { EmptySection } from './pages/components/EmptySection';
import { InputNumberSection } from './pages/components/InputNumberSection';
import { KbdSection } from './pages/components/KbdSection';
import { RateSection } from './pages/components/RateSection';
import { SegmentedSection } from './pages/components/SegmentedSection';
import { StatisticSection } from './pages/components/StatisticSection';
import { StepsSection } from './pages/components/StepsSection';
import { TagSection } from './pages/components/TagSection';
import { TimelineSection } from './pages/components/TimelineSection';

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
  accordion: AccordionSection,
  breadcrumb: BreadcrumbSection,
  progress: ProgressSection,
  spinner: SpinnerSection,
  drawer: DrawerSection,
  'dropdown-menu': DropdownMenuSection,
  popover: PopoverSection,
  slider: SliderSection,
  avatar: AvatarSection,
  empty: EmptySection,
  'input-number': InputNumberSection,
  kbd: KbdSection,
  rate: RateSection,
  segmented: SegmentedSection,
  statistic: StatisticSection,
  steps: StepsSection,
  tag: TagSection,
  timeline: TimelineSection,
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
  themeToDark: string;
  themeToLight: string;
  switchLanguage: string;
  license: string;
}> = {
  ko: {
    notFoundTitle: 'linekit - 페이지를 찾을 수 없습니다',
    pageNavLabel: '이전/다음 페이지',
    prev: '← 이전',
    next: '다음 →',
    menu: '메뉴',
    closeMenu: '메뉴 닫기',
    brandSub: ['White + Red 두 컬러', 'React 컴포넌트 라이브러리'],
    navLabel: '가이드 목차',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
    switchLanguage: '언어 전환',
    license: 'MIT 라이선스',
  },
  en: {
    notFoundTitle: 'linekit - Page not found',
    pageNavLabel: 'Previous / next page',
    prev: '← Previous',
    next: 'Next →',
    menu: 'Menu',
    closeMenu: 'Close menu',
    brandSub: ['White + Red, two colors only', 'React component library'],
    navLabel: 'Guide contents',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    switchLanguage: 'Switch language',
    license: 'MIT License',
  },
};

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const t = useStrings(STRINGS);
  return (
    <button
      type="button"
      className="g-lang-btn"
      onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
      aria-label={t.switchLanguage}
    >
      {lang === 'ko' ? 'EN' : 'KO'}
    </button>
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

const EXAMPLE_PAGES: Record<string, () => React.JSX.Element> = {
  dashboard: DashboardExample,
  login: LoginExample,
  settings: SettingsExample,
  products: ProductsExample,
  board: BoardExample,
  checkout: CheckoutExample,
  'theme-playground': ThemePlaygroundExample,
};

function ExamplePage() {
  const { name } = useParams();
  const Page = name ? EXAMPLE_PAGES[name] : undefined;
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
          className="g-menu-btn"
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
                    end={item.path === '/' || item.path === '/examples'}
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
          <Route path="/icons" element={<Icons />} />
          <Route path="/examples" element={<ExamplesIndex />} />
          <Route path="/examples/:name" element={<ExamplePage />} />
          <Route path="/components/:name" element={<ComponentPage />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <PageNav />

        <footer className="g-footer">
          <span>LINEKIT — WHITE + RED</span>
          <span>
            <a href="https://github.com/y8nju/linekit">GitHub</a> · {t.license}
          </span>
        </footer>
      </main>
    </div>
  );
}
