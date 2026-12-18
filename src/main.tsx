import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
import './index.css'
import { analytics } from './content/site'
import { startAnalytics } from './lib/track'

startAnalytics(analytics.plausibleScript);
// Bundel draait: de animatie-begintoestanden (html.nx-js) mogen blijven staan.
(window as unknown as { __nxReady: boolean }).__nxReady = true;

const container = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
const path = window.location.pathname.replace(/\/+$/, "") || "/";

// Alleen hydrateren als de HTML bij deze URL hoort; een host-fallback naar index.html krijgt een schone render.
if (container.dataset.route === path) {
  hydrateRoot(container, app);
} else {
  container.innerHTML = "";
  createRoot(container).render(app);
}
