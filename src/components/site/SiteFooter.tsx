import { Link } from "react-router-dom";
import { footerNav, footerLegal, contact, brand, addressLine } from "@/content/site";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="border-t border-lv-line bg-lv-surface px-5 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-xs text-[14px] text-lv-muted">{brand.tagline}</p>
          <ul className="mt-5 space-y-1 text-[14px] text-lv-body">
            <li><a className="hover:text-lv-ink" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="hover:text-lv-ink" href={contact.phoneHref}>{contact.phone}</a></li>
          </ul>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <p className="text-[14px] font-semibold text-lv-ink">{col.title}</p>
            <ul className="mt-4 space-y-2 text-[14px] text-lv-body">
              {col.links.map((l) => <li key={l.href}><Link className="hover:text-lv-ink" to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div data-footer-legal className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-lv-line pt-6 text-[13px] text-lv-muted">
        <p>© {new Date().getFullYear()} {brand.name} · {addressLine}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link className="hover:text-lv-ink" to={footerLegal.privacy.href}>{footerLegal.privacy.label}</Link></li>
          <li><a className="hover:text-lv-ink" href={contact.linkedin} rel="noopener noreferrer" target="_blank">{footerLegal.linkedin}</a></li>
        </ul>
      </div>
    </footer>
  );
}
