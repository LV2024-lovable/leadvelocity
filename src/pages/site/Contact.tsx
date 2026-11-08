import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { contactPage as C } from "@/content/pages";
import { addressLine, contact } from "@/content/site";
import { SiteLayout, Seo, Section, SectionHead, Card, ClosingCta } from "@/components/site";

/** /contact: bellen, mailen of LinkedIn, het adres, daarna het gratis gesprek als hoofdingang. */
export default function Contact() {
  const routes = [
    { label: C.phoneLabel, value: contact.phone, href: contact.phoneHref, Icon: Phone },
    { label: C.emailLabel, value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: C.linkedinLabel, value: C.linkedinValue, href: contact.linkedin, Icon: Linkedin },
  ];
  return (
    <SiteLayout>
      <Seo title={C.seoTitle} description={C.seoDescription} path="/contact" />
      <Section tone="surface" className="pt-14 md:pt-20">
        <SectionHead as="h1" eyebrow={C.eyebrow} title={C.h1} intro={C.intro} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map(({ label, value, href, Icon }) => (
            <a key={label} href={href} className="group block rounded-[inherit]">
              <Card float={false} className="h-full p-6 shadow-float">
                <Icon aria-hidden className="h-5 w-5 text-lv-ink" />
                <p className="mt-4 text-[14px] text-lv-muted">{label}</p>
                <p className="mt-1 break-words text-[17px] font-medium tracking-[-0.01em] text-lv-ink group-hover:underline">{value}</p>
              </Card>
            </a>
          ))}
          {/* Adres: geen link en geen postcode (besluit Bart 2026-11-08). */}
          <div>
            <Card float={false} className="h-full p-6 shadow-float">
              <MapPin aria-hidden className="h-5 w-5 text-lv-ink" />
              <p className="mt-4 text-[14px] text-lv-muted">{C.addressLabel}</p>
              <p className="mt-1 break-words text-[17px] font-medium tracking-[-0.01em] text-lv-ink">{addressLine}</p>
            </Card>
          </div>
        </div>
      </Section>
      <ClosingCta source="contact" />
    </SiteLayout>
  );
}
