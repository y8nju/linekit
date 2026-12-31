import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from 'linekit';
import 'linekit/styles.css';
import './guide.css';
import App from './App';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('#root element not found');

createRoot(rootEl).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ToastProvider position="bottom-right">
        <App />
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>
);
