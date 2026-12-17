import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { contactPage } from "@/content/pages";
import { addressLine, contact, ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal } from "@/components/nx";

/** /contact: de directe routes als grote rijen; het gratis gesprek blijft de hoofdingang. */
export default function Contact() {
  const rows = [
    { icon: Phone, label: contactPage.phoneLabel, value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: contactPage.emailLabel, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Linkedin, label: contactPage.linkedinLabel, value: contactPage.linkedinValue, href: contact.linkedin, external: true },
    { icon: MapPin, label: contactPage.addressLabel, value: addressLine },
  ];
  return (
    <Layout>
      <Seo title={contactPage.seoTitle} description={contactPage.seoDescription} path="/contact" />
      <PageHero compact eyebrow={contactPage.eyebrow} title={contactPage.h1} intro={contactPage.intro}
        actions={<Button to={checkHref({ source: "contact" })} ctaId="contact" variant="blue">{ctaLabels.primary}</Button>} />
      <section data-tone="light" className="nx-section">
        <ul className="nx-gutter border-t border-[var(--nx-line)]">
          {rows.map((r, i) => {
            const inner = (
              <>
                <span className="nx-label w-[120px] flex-none pt-3 text-nx-body">{r.label}</span>
                <span className="nx-h2 min-w-0 flex-1 break-words transition-colors duration-500 group-hover:text-nx-blue">{r.value}</span>
                {r.href && <span className="hidden h-14 w-14 flex-none items-center justify-center rounded-full bg-nx-grey transition-[transform,background-color,color] duration-700 ease-nx group-hover:rotate-45 group-hover:bg-nx-ink group-hover:text-white md:flex"><ArrowUpRight aria-hidden className="h-5 w-5" /></span>}
              </>
            );
            const cls = "group flex flex-col gap-3 py-[clamp(24px,3vw,40px)] md:flex-row md:items-center md:gap-10";
            return (
              <Reveal as="li" key={r.label} delay={i * 0.05} className="border-b border-[var(--nx-line)]">
                {r.href ? <a href={r.href} className={cls} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a> : <div className={cls}>{inner}</div>}
              </Reveal>
            );
          })}
        </ul>
      </section>
    </Layout>
  );
}
