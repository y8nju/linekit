import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from 'linekit';
import 'linekit/styles.css';
import './guide.css';
import App from './App';
import { LanguageProvider, useLanguage } from './i18n';
import { ThemeProvider } from './theme';

function LocalizedToastProvider({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();
  return (
    <ToastProvider
      position="bottom-right"
      closeLabel={lang === 'ko' ? '알림 닫기' : 'Dismiss notification'}
    >
      {children}
    </ToastProvider>
  );
}

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('#root element not found');

createRoot(rootEl).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ThemeProvider>
        <LanguageProvider>
          <LocalizedToastProvider>
            <App />
          </LocalizedToastProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
