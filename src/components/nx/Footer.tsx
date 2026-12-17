import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Linkedin } from "lucide-react";
import { addressLine, brand, contact, ctaLabels, footerLegal } from "@/content/site";
import { solutions, solutionPath } from "@/content/solutions";
import { services, servicePath, servicesPage } from "@/content/services";
import { checkHref } from "@/lib/cta";
import { scrollToTarget } from "@/hooks/useSmoothScroll";
import { LogoMark } from "./Logo";

const quickLinks = [
  { label: "Cases", href: "/cases" },
  { label: "Aanpak", href: "/aanpak" },
  { label: "Prijzen", href: "/prijzen" },
  { label: "Voorbeelden", href: "/voorbeelden" },
  { label: "Kennisbank", href: "/kennisbank" },
  { label: "ROI-calculator", href: "/ai-roi-calculator" },
  { label: "Over ons", href: "/over" },
  { label: "Veiligheid en data", href: "/veiligheid" },
  { label: "Contact", href: "/contact" },
];

/** Footer uit de referentie: merkregel, contactkaart en knop links; kolommen rechts; donkere balk onderaan. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-tone="light" className="mt-[var(--nx-section)]">
      <div className="nx-gutter">
        <div className="flex flex-col gap-6 border-b border-[var(--nx-line)] pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[clamp(30px,2.6vw,40px)] font-medium tracking-[-0.045em] [--logo-cut:#fff]"><LogoMark className="h-9 w-9" />{brand.name}</p>
            <p className="mt-3 max-w-[560px] text-[16px] text-nx-body">AI-implementatiepartner voor het MKB. Wij bouwen en beheren systemen die het voorwerk doen; je team beslist.</p>
          </div>
          <button type="button" onClick={() => scrollToTarget(0)} className="nx-label self-start rounded-full bg-nx-grey px-4 py-3 transition-colors hover:bg-nx-ink hover:text-white md:self-auto">Terug naar boven ↑</button>
        </div>

        <div className="grid gap-14 py-16 lg:grid-cols-[minmax(0,390px)_1fr] lg:gap-20">
          <div>
            <p className="text-[clamp(28px,2.6vw,38px)] font-medium leading-[1.08] tracking-[-0.045em]">{brand.tagline.split(". ").map((s, i, a) => <span key={i} className="block">{s}{i < a.length - 1 ? "." : ""}</span>)}</p>
            <dl className="mt-8 rounded-tile bg-nx-grey px-5">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--nx-line)] py-5">
                <dt className="nx-label text-nx-body">Mail ons</dt>
                <dd><a href={`mailto:${contact.email}`} className="text-[16px] font-medium hover:text-nx-blue">{contact.email}</a></dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-5">
                <dt className="nx-label text-nx-body">Bel ons</dt>
                <dd><a href={contact.phoneHref} className="text-[16px] font-medium hover:text-nx-blue">{contact.phone}</a></dd>
              </div>
            </dl>
            <Link to={checkHref({ source: "footer" })} className="group mt-3 flex h-[60px] items-center gap-4 rounded-full bg-nx-ink pl-2 pr-6 text-[17px] font-medium text-white shadow-[0_12px_28px_-12px_rgba(14,14,14,0.6)] transition-transform duration-500 ease-nx hover:-translate-y-0.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-nx-ink transition-transform duration-700 ease-nx group-hover:rotate-[-12deg]"><Calendar aria-hidden className="h-4 w-4" /></span>
              {ctaLabels.primary}
              <ArrowUpRight aria-hidden className="ml-auto h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-[1fr_1.15fr_0.75fr_0.8fr]">
            <FooterCol title="Diensten" links={[...servicesPage.groups.flatMap((g) => services.filter((s) => s.group === g.id)).map((s) => ({ label: s.navLabel, href: servicePath(s.slug) })), { label: "Alle diensten", href: "/diensten" }]} />
            <FooterCol title="Oplossingen" links={solutions.map((s) => ({ label: s.name, href: solutionPath(s.slug) }))} />
            <FooterCol title="Snelle links" links={quickLinks} />
            <div>
              <h2 className="text-[14px] font-medium tracking-normal text-nx-body">Volg ons</h2>
              <ul className="mt-6 space-y-3">
                <li><a href={contact.linkedin} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-[18px] tracking-[-0.02em] hover:text-nx-blue"><Linkedin aria-hidden className="h-4 w-4" />LinkedIn</a></li>
              </ul>
              <h2 className="mt-12 text-[14px] font-medium tracking-normal text-nx-body">Adres</h2>
              <p className="mt-4 text-[18px] tracking-[-0.02em]">{addressLine}</p>
              <p className="mt-3"><Link to="/ai-bureau-amsterdam" className="text-[15px] text-nx-body underline underline-offset-4 hover:text-nx-blue">AI-bureau in Amsterdam</Link></p>
            </div>
          </div>
        </div>
      </div>

      <div className="nx-panel nx-dark mb-2 flex flex-col gap-4 px-[calc(var(--nx-gutter)-8px)] py-6 text-[15px] md:flex-row md:items-center md:justify-between" data-tone="dark">
        <p>© {year} {brand.name}. Alle rechten voorbehouden.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-white/60">
          <li><Link to={footerLegal.privacy.href} className="hover:text-white">{footerLegal.privacy.label}</Link></li>
          <li><Link to="/veiligheid" className="hover:text-white">Veiligheid en data</Link></li>
          <li><a href="/sitemap.xml" className="hover:text-white">Sitemap</a></li>
        </ul>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-[14px] font-medium tracking-normal text-nx-body">{title}</h2>
      <ul className="mt-6 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link to={l.href} className="group relative inline-block whitespace-nowrap text-[16px] tracking-[-0.02em] xl:text-[17px]">
              <span className="nx-btn-roll"><span>{l.label}</span><span aria-hidden className="text-nx-blue">{l.label}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
