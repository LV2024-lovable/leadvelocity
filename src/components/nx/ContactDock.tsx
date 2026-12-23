import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import * as Popover from "@radix-ui/react-popover";
import { CalendarDays, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { contact, contactMenu, ctaLabels } from "@/content/site";
import { STRATEGY_PATH } from "@/lib/cta";
import { contactOptions, isDockHiddenOn, shouldInterceptClick, returnFocusTarget, DOCK_SCROLL_THRESHOLD, type ContactChannel } from "@/lib/contact";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { TextLink } from "./Button";

const icons: Record<ContactChannel, typeof Phone> = { agenda: CalendarDays, telefoon: Phone, whatsapp: MessageCircle };

/**
 * Zwevende contactknop met menu (spec 2026-12-23-contactmenu): direct een moment kiezen, bellen of WhatsApp.
 * Verschijnt na de hero, verdwijnt bij het slotblok en de footer, en staat niet op het formulier en /bedankt.
 * Elk element met `data-contact-menu` (de headerknoppen) opent hetzelfde menu; zonder JavaScript blijft dat een link.
 */
export function ContactDock() {
  const { pathname } = useLocation();
  const hiddenRoute = isDockHiddenOn(pathname);
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);
  /** Knop buiten de dock die het menu opende (header, uitklapmenu, mobiel menu); daar gaat de focus terug. */
  const opener = useRef<HTMLElement | null>(null);

  // Bij een routewissel dicht.
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (hiddenRoute) return;
    const onScroll = () => setPastHero(window.scrollY > DOCK_SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setBlocked(inView.size > 0);
    });
    // Na het renderen van de nieuwe pagina zoeken, anders mist de observer het slotblok.
    const t = window.setTimeout(() => document.querySelectorAll("[data-closing-cta], footer").forEach((el) => io.observe(el)), 0);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
      io.disconnect();
      setBlocked(false);
    };
  }, [hiddenRoute, pathname]);

  // Headerknoppen openen het menu in plaats van naar het formulier te gaan (capture: vóór de router-link).
  useEffect(() => {
    if (hiddenRoute) return;
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.("[data-contact-menu]");
      if (!trigger || !shouldInterceptClick(e)) return;
      e.preventDefault();
      opener.current = trigger as HTMLElement;
      track("cta_click", { cta_id: "contact_menu" });
      setOpen(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [hiddenRoute]);

  if (hiddenRoute) return null;
  const visible = open || (pastHero && !blocked);

  return (
    <div
      data-contact-dock
      className={cn(
        "fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-[var(--nx-gutter)] z-40 transition-[opacity,transform,visibility] duration-300 ease-nx motion-reduce:transition-none",
        visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0",
      )}
    >
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <button
            type="button"
            className="nx-btn shadow-[0_20px_40px_-16px_rgba(58,122,242,0.6)]"
            data-variant="blue"
            onClick={() => { if (!open) { opener.current = null; track("cta_click", { cta_id: "contact_menu" }); } }}
          >
            <span className="nx-btn-roll"><span>{ctaLabels.short}</span><span aria-hidden>{ctaLabels.short}</span></span>
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            side="top"
            align="end"
            sideOffset={10}
            collisionPadding={12}
            data-self-tracked
            aria-label={contactMenu.title}
            onCloseAutoFocus={(e) => {
              const el = opener.current;
              opener.current = null;
              const openerUsable = !!el && el.isConnected && el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden";
              const target = returnFocusTarget({ openerUsable, dockStaysVisible: pastHero && !blocked });
              if (target === "dock") return; // Radix zet de focus terug op de dockknop
              e.preventDefault();
              (target === "opener" ? el! : document.getElementById("main"))?.focus();
            }}
            className="z-50 w-[min(340px,calc(100vw-24px))] rounded-[22px] bg-white p-5 text-nx-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06] focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-2 motion-reduce:animate-none"
          >
            <p className="text-[19px] font-medium leading-tight">{contactMenu.title}</p>
            <p className="nx-label mt-2 text-nx-body">{contactMenu.sub}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {contactOptions(contact, contactMenu).map((o) => {
                const Icon = icons[o.channel];
                return (
                  <li key={o.channel}>
                    <a
                      href={o.href}
                      {...(o.newTab && { target: "_blank", rel: "noopener" })}
                      onClick={() => { track("contact_click", { channel: o.channel }); setOpen(false); }}
                      className="group flex min-h-[52px] items-center gap-3 rounded-2xl bg-nx-grey px-4 text-[16px] font-medium transition-colors hover:bg-[#e9e9e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a7af2]"
                    >
                      <Icon aria-hidden className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                      <span className="flex-1">{o.label}</span>
                      <ArrowUpRight aria-hidden className="h-4 w-4 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-center">
              <TextLink to={STRATEGY_PATH} className="text-[15px]">{contactMenu.formLink}</TextLink>
            </p>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
