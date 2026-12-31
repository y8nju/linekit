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

function ComponentPage() {
  const { name } = useParams();
  const Page = name ? COMPONENT_PAGES[name] : undefined;
  if (!Page) return <NotFound />;
  return <Page />;
}

/** Scroll to top and sync the document title on every route change. */
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title =
      routeByPath(pathname)?.title ?? '페이지를 찾을 수 없습니다 — linekit';
  }, [pathname]);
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
  const index = ALL_ROUTES.findIndex((route) => route.path === pathname);
  if (index < 0) return null;
  const prev = ALL_ROUTES[index - 1];
  const next = ALL_ROUTES[index + 1];
  return (
    <nav className="g-page-nav" aria-label="이전/다음 페이지">
      {prev ? (
        <Link to={prev.path} className="g-page-nav-link">
          <span className="g-page-nav-dir">← 이전</span>
          <span>{prev.label}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={next.path} className="g-page-nav-link is-next">
          <span className="g-page-nav-dir">다음 →</span>
          <span>{next.label}</span>
        </Link>
      )}
    </nav>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);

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
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={navOpen}
          aria-controls="guide-nav"
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? '메뉴 닫기' : '메뉴'}
        </Button>
      </div>

      {navOpen && (
        <button
          type="button"
          className="g-scrim"
          aria-label="메뉴 닫기"
          onClick={() => setNavOpen(false)}
        />
      )}

      <aside className={`g-sidebar${navOpen ? ' is-open' : ''}`}>
        <Link className="g-brand" to="/" onClick={() => setNavOpen(false)}>
          <span className="g-brand-name">linekit</span>
        </Link>
        <p className="g-brand-sub">
          White + Red 두 컬러
          <br />
          React 컴포넌트 라이브러리
        </p>
        <nav id="guide-nav" className="g-nav" aria-label="가이드 목차">
          {NAV.map((group) => (
            <div key={group.title} className="g-nav-group">
              <div className="g-nav-group-title">{group.title}</div>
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
                    <span>{item.label}</span>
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
