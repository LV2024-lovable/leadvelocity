import { Toaster as Sonner } from "@/components/ui/sonner";
import { ContactDock } from "@/components/nx/ContactDock";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { lazy, Suspense } from "react";
import { cases, casePath } from "./content/cases";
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
import Veiligheid from "./pages/site/Veiligheid";
import Contact from "./pages/site/Contact";
import CampaignPage from "./pages/site/CampaignPage";
import BranchPage from "./pages/site/BranchPage";
import CasePage from "./pages/site/CasePage";
import Cases from "./pages/site/Cases";
import { branches, branchPath } from "./content/branches";
import NotFound from "./pages/NotFound";
import Oplossingen from "./pages/site/Oplossingen";
import Oplossing from "./pages/site/Oplossing";
import Diensten from "./pages/site/Diensten";
import Dienst from "./pages/site/Dienst";
import { services, servicePath } from "./content/services";
import { solutions, solutionPath } from "./content/solutions";
import Kennisbank from "./pages/site/Kennisbank";
import KennisbankArtikel from "./pages/site/KennisbankArtikel";
import RoiCalculator from "./pages/site/RoiCalculator";
import Lokaal from "./pages/site/Lokaal";
import { articles, knowledgePath } from "./content/kennisbank";
import { roiCalculatorPath } from "./content/tools";
import { enabledNiches, NICHE_BASE_PATH, nicheLandings, nichePath } from "./content/niches";
import Niches from "./pages/site/Niches";
import NichePage from "./pages/site/NichePage";
import NicheLanding from "./pages/site/NicheLanding";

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

/**
 * Conceptpagina's: alleen lokaal in dev (src/pages/concept/ staat niet in git, zie .git/info/exclude).
 * In een build is dit leeg; daar bestaan deze routes niet.
 */
const conceptModules = import.meta.env.DEV ? import.meta.glob<{ default: React.ComponentType }>("./pages/concept/*.tsx") : {};
const conceptRoutes = Object.entries(conceptModules).map(([file, load]) => ({
  path: `/concept/${file.split("/").pop()!.replace(/\.tsx$/, "").toLowerCase()}`,
  Page: lazy(load),
}));

/** Routes en toaster: gedeeld door de browser (BrowserRouter) en de prerender (StaticRouter). */
export const AppShell = () => (
  <>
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
            <Route path="/diensten" element={<Diensten />} />
            {services.map((s) => <Route key={s.slug} path={servicePath(s.slug)} element={<Dienst key={s.slug} slug={s.slug} />} />)}
            <Route path="/oplossingen" element={<Oplossingen />} />
            {solutions.map((s) => <Route key={s.slug} path={solutionPath(s.slug)} element={<Oplossing key={s.slug} slug={s.slug} />} />)}
            <Route path="/kennisbank" element={<Kennisbank />} />
            {articles.map((a) => <Route key={a.slug} path={knowledgePath(a.slug)} element={<KennisbankArtikel key={a.slug} slug={a.slug} />} />)}
            <Route path={roiCalculatorPath} element={<RoiCalculator />} />
            <Route path="/ai-bureau-amsterdam" element={<Lokaal />} />
            {/* Niche-engine (build brief 2026-12-23): noindex tot Bart een niche vrijgeeft; onbekende slugs → 404 */}
            <Route path={NICHE_BASE_PATH} element={<Niches />} />
            {enabledNiches.map((n) => <Route key={n.slug} path={nichePath(n.slug)} element={<NichePage key={n.slug} slug={n.slug} />} />)}
            {nicheLandings.map((l) => <Route key={l.slug} path={nichePath(l.slug)} element={<NicheLanding key={l.slug} slug={l.slug} />} />)}
            <Route path="/aanpak" element={<Aanpak />} />
            <Route path="/prijzen" element={<Prijzen />} />
            <Route path="/voorbeelden" element={<Voorbeelden />} />
            {branches.map((b) => <Route key={b.id} path={branchPath(b.id)} element={<BranchPage key={b.id} id={b.id} />} />)}
            <Route path="/over" element={<Over />} />
            <Route path="/strategiegesprek" element={<Strategiegesprek />} />
            <Route path="/bedankt" element={<Bedankt />} />
            {cases.map((c) => <Route key={c.slug} path={casePath(c.slug)} element={<CasePage key={c.slug} slug={c.slug} />} />)}
            <Route path="/cases" element={<Cases />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/veiligheid" element={<Veiligheid />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/campagnes/offerte-intake" element={<CampaignPage key="offerte-intake" id="offerte-intake" />} />
            <Route path="/campagnes/aftersales" element={<CampaignPage key="aftersales" id="aftersales" />} />
            <Route path="/campagnes/service-intake" element={<CampaignPage key="service-intake" id="service-intake" />} />
            <Route path="/campagnes/project-intake" element={<CampaignPage key="project-intake" id="project-intake" />} />

            {/* Inzichten: noindex, buiten menu en footer, wel bereikbaar */}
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
            {conceptRoutes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          {/* Zwevende contactknop op elke route, ook campagnepagina's (spec 2026-12-23-contactmenu) */}
          <ContactDock />
          <Sonner />
  </>
);

const App = () => (
  <React.StrictMode>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </React.StrictMode>
);

export default App;
