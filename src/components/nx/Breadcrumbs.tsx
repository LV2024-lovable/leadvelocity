import { Link } from "react-router-dom";
import { breadcrumbLabels, type Crumb } from "@/content/breadcrumbs";

/** Zichtbaar kruimelpad boven de H1. Toont alleen de bovenliggende pagina's; de H1 eronder is de huidige pagina. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const parents = crumbs.slice(0, -1);
  if (parents.length < 2) return null;
  return (
    <nav aria-label={breadcrumbLabels.nav} className="mb-6">
      <ol className="nx-label flex flex-wrap items-center gap-x-2 text-white/55">
        {parents.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            <Link to={c.path} className="inline-block py-2 transition-colors hover:text-white">{c.name}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
