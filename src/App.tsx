import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { lazy, Suspense } from "react";
import { redirects } from "./content/redirects";
import Home from "./pages/site/Home";
import CategoryPage from "./pages/site/CategoryPage";
import Aanpak from "./pages/site/Aanpak";
import Prijzen from "./pages/site/Prijzen";
import Voorbeelden from "./pages/site/Voorbeelden";
import Over from "./pages/site/Over";
import Strategiegesprek from "./pages/site/Strategiegesprek";
import { RedirectWithQuery } from "./components/site/RedirectWithQuery";
import Bedankt from "./pages/site/Bedankt";
import Privacy from "./pages/site/Privacy";
import CampaignPage from "./pages/site/CampaignPage";
import NotFound from "./pages/NotFound";

const Inzichten = lazy(() => import("./pages/Inzichten"));
const AiInGroothandel2026 = lazy(() => import("./pages/inzichten/AiInGroothandel2026"));
const AiPricingVoorGroothandel = lazy(() => import("./pages/inzichten/AiPricingVoorGroothandel"));
const AiVoorMaakindustrieOee = lazy(() => import("./pages/inzichten/AiVoorMaakindustrieOee"));
const PredictiveMaintenanceMachinebouw = lazy(() => import("./pages/inzichten/PredictiveMaintenanceMachinebouw"));
const VrachtwagenheffingAiCompensatie = lazy(() => import("./pages/inzichten/VrachtwagenheffingAiCompensatie"));
const CsrdScope3AutomatiseringTransport = lazy(() => import("./pages/inzichten/CsrdScope3AutomatiseringTransport"));
const GroothandelWhitepaper2026 = lazy(() => import("./pages/whitepapers/GroothandelWhitepaper2026"));
const MaakindustrieWhitepaper2026 = lazy(() => import("./pages/whitepapers/MaakindustrieWhitepaper2026"));
const TransportWhitepaper2026 = lazy(() => import("./pages/whitepapers/TransportWhitepaper2026"));
const GroothandelPromptPack = lazy(() => import("./pages/promptpacks/GroothandelPromptPack"));
const MaakindustriePromptPack = lazy(() => import("./pages/promptpacks/MaakindustriePromptPack"));
const TransportPromptPack = lazy(() => import("./pages/promptpacks/TransportPromptPack"));
const BrandAssets = lazy(() => import("./pages/BrandAssets"));
// Alleen in DEV: overzicht van alle 3D-objecten (Task 2); niet in productie, niet in de sitemap, weg in Task 6.
const ObjectsPreview = import.meta.env.DEV ? lazy(() => import("./pages/dev/ObjectsPreview")) : null;

const App = () => (
  <React.StrictMode>
      <BrowserRouter>
          {/* Inzichten, whitepapers, promptpacks en brand laden pas bij bezoek — houdt de hoofdbundel klein */}
          <Suspense fallback={null}>
          <Routes>
            {/* Oude URL's → nieuwe structuur, met querystring (client-side; 301 op hosting = livegang-punt) */}
            {redirects.map((r) => <Route key={r.from} path={r.from} element={<RedirectWithQuery to={r.to} />} />)}

            <Route path="/" element={<Home />} />
            {/* Doelgroeppagina's: buiten het menu, bereikbaar via hun URL (spec §5) */}
            <Route path="/groothandels" element={<CategoryPage key="groothandels" id="groothandels" />} />
            <Route path="/importeurs-distributeurs" element={<CategoryPage key="importeurs-distributeurs" id="importeurs-distributeurs" />} />
            <Route path="/service-onderhoud" element={<CategoryPage key="service-onderhoud" id="service-onderhoud" />} />
            <Route path="/maatwerk-montage" element={<CategoryPage key="maatwerk-montage" id="maatwerk-montage" />} />
            <Route path="/aanpak" element={<Aanpak />} />
            <Route path="/prijzen" element={<Prijzen />} />
            <Route path="/voorbeelden" element={<Voorbeelden />} />
            <Route path="/over" element={<Over />} />
            <Route path="/strategiegesprek" element={<Strategiegesprek />} />
            <Route path="/bedankt" element={<Bedankt />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/campagnes/offerte-intake" element={<CampaignPage key="offerte-intake" id="offerte-intake" />} />
            <Route path="/campagnes/aftersales" element={<CampaignPage key="aftersales" id="aftersales" />} />
            <Route path="/campagnes/service-intake" element={<CampaignPage key="service-intake" id="service-intake" />} />
            <Route path="/campagnes/project-intake" element={<CampaignPage key="project-intake" id="project-intake" />} />

            {/* Inzichten — footer-only, inhoud ongewijzigd */}
            <Route path="/inzichten" element={<Inzichten />} />
            <Route path="/inzichten/ai-in-nederlandse-technische-groothandel-2026" element={<AiInGroothandel2026 />} />
            <Route path="/inzichten/ai-pricing-voor-groothandel" element={<AiPricingVoorGroothandel />} />
            <Route path="/inzichten/ai-voor-nederlandse-maakindustrie-oee" element={<AiVoorMaakindustrieOee />} />
            <Route path="/inzichten/predictive-maintenance-machinebouw" element={<PredictiveMaintenanceMachinebouw />} />
            <Route path="/inzichten/vrachtwagenheffing-2026-ai-compensatie" element={<VrachtwagenheffingAiCompensatie />} />
            <Route path="/inzichten/csrd-scope-3-automatisering-transport" element={<CsrdScope3AutomatiseringTransport />} />
            <Route path="/whitepapers/ai-in-technische-groothandel-2026" element={<GroothandelWhitepaper2026 />} />
            <Route path="/whitepapers/ai-voor-nederlandse-maakindustrie-2026" element={<MaakindustrieWhitepaper2026 />} />
            <Route path="/whitepapers/ai-voor-nederlandse-transport-2026" element={<TransportWhitepaper2026 />} />
            <Route path="/bronnen/prompts/groothandel-2026" element={<GroothandelPromptPack />} />
            <Route path="/bronnen/prompts/maakindustrie-2026" element={<MaakindustriePromptPack />} />
            <Route path="/bronnen/prompts/transport-2026" element={<TransportPromptPack />} />
            <Route path="/brand" element={<BrandAssets />} />
            {ObjectsPreview && <Route path="/_objects" element={<ObjectsPreview />} />}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          <Sonner />
      </BrowserRouter>
  </React.StrictMode>
);

export default App;
