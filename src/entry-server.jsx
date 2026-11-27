import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { AppRoutes } from './App';

export function render(url, basePath = '/') {
  const helmetContext = {};
  const locationUrl = basePath === '/' ? url : `${basePath.replace(/\/+$/, '')}${url}`;

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter basename={basePath} location={locationUrl}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  return {
    html,
    helmet: helmetContext.helmet,
  };
}
