import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
import './index.css'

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
