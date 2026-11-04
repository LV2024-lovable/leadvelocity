import { Helmet } from "react-helmet-async";
import { OG_IMAGE_URL, SITE_URL, archivedRoutes, nicheRoutes } from "@/content/site";

export function Seo({ title, description, path, noindex = false }: { title: string; description?: string; path: string; noindex?: boolean }) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  // Gearchiveerde pagina's (M9) en nichepagina's zijn altijd noindex, ook als de pagina zelf geen noindex doorgeeft.
  const clean = path.replace(/\/+$/, "") || "/";
  const robotsNoindex = noindex || archivedRoutes.includes(clean) || nicheRoutes.includes(clean);
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      {robotsNoindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE_URL} />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={OG_IMAGE_URL} />
    </Helmet>
  );
}
