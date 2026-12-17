import { Link } from "react-router-dom";
import { footerNav, footerLegal, contact, brand, addressLine } from "@/content/site";
import { Logo } from "./SiteHeader";

/** Op mobiel ≥44px tikhoogte via padding (geen grotere letter); vanaf md weer de strakke stapel. */
const TAP = "inline-block py-3 hover:text-lv-ink md:py-0";

export function SiteFooter() {
  return (
    <footer className="border-t border-lv-line bg-lv-surface px-5 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-[14px] text-lv-muted">{brand.tagline}</p>
          <ul className="mt-2 text-[14px] text-lv-body md:mt-5 md:space-y-1">
            <li><a className={TAP} href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className={TAP} href={contact.phoneHref}>{contact.phone}</a></li>
          </ul>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <p className="text-[14px] font-semibold text-lv-ink">{col.title}</p>
            <ul className="mt-1 text-[14px] text-lv-body md:mt-4 md:space-y-2">
              {col.links.map((l) => <li key={l.href}><Link className={TAP} to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div data-footer-legal className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-lv-line pt-6 text-[13px] text-lv-muted">
        <p>© {new Date().getFullYear()} {brand.name} · {addressLine}</p>
        <ul className="-my-3 flex flex-wrap gap-x-5 md:my-0 md:gap-y-2">
          <li><Link className={TAP} to={footerLegal.privacy.href}>{footerLegal.privacy.label}</Link></li>
          <li><a className={TAP} href={contact.linkedin} rel="noopener noreferrer" target="_blank">{footerLegal.linkedin}</a></li>
        </ul>
      </div>
    </footer>
  );
}
