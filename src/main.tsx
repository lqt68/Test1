import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AppProvider } from './context/AppContext';
import '@fontsource-variable/commissioner';
import App from './App';
import './index.css';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found');
}

const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;

createRoot(rootEl).render(
  <StrictMode>
    <Router>
      <ToastProvider>
        <AppProvider>
          <App />
        </AppProvider>
      </ToastProvider>
    </Router>
  </StrictMode>
);
