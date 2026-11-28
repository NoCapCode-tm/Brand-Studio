import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './styles/global.css';
import { AppRoutes } from './App';

const rootEl = document.getElementById('root');

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const normalizeRoute = (pathname) => {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  let rel = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  if (!rel.startsWith('/')) rel = `/${rel}`;
  return rel.length > 1 ? rel.replace(/\/+$/, '') : rel;
};

const ssrRoute = rootEl.getAttribute('data-ssr-route');
const currentRoute = normalizeRoute(window.location.pathname);

if (rootEl.firstElementChild && ssrRoute === currentRoute) {
  hydrateRoot(rootEl, app);
} else {
  if (rootEl.firstElementChild) {
    rootEl.innerHTML = '';
  }
  createRoot(rootEl).render(app);
}
