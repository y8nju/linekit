import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Lang = 'ko' | 'en';

/** A value provided in both guide languages. */
export type Localized<T> = Record<Lang, T>;

const STORAGE_KEY = 'linekit-guide-lang';

const META_DESCRIPTIONS: Localized<string> = {
  ko: 'linekit — 화이트 배경 위에 레드 직선·점선·이중선·각진 박스만으로 구성하는 두 컬러 React 컴포넌트 라이브러리 가이드',
  en: 'linekit — a two-color React component library guide built only from red straight, dashed, and double lines and sharp boxes on white',
};

function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ko' || stored === 'en') return stored;
  } catch {
    // Storage may be unavailable (private mode); fall through to detection.
  }
  const browser = window.navigator.language?.toLowerCase() ?? '';
  if (browser.startsWith('ko')) return 'ko';
  if (browser.startsWith('en')) return 'en';
  return 'ko';
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', META_DESCRIPTIONS[lang]);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures; the toggle still works for this session.
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

/**
 * Pick the active language from a co-located dictionary. Each page defines
 * `const STRINGS: Localized<{...}> = { ko: {...}, en: {...} }` next to its
 * component and reads it with `const t = useStrings(STRINGS)`.
 */
export function useStrings<T>(dict: Localized<T>): T {
  const { lang } = useLanguage();
  return dict[lang];
}
