import React from "react";
import { Check, Globe2, Languages, Mail, MapPin, MessageCircle, Paperclip, Sparkles, Star, TrendingUp, User } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Productbeelden in code. Ze laten alleen zien wat in cases.ts / solutions.ts als gebouwd staat; namen zijn generiek
 * en er staan geen verzonnen resultaten in. Elk beeld draagt het label "Illustratie".
 */

function Window({ children, className, title }: { children: React.ReactNode; className?: string; title?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] bg-white text-nx-ink shadow-[0_1px_2px_rgba(0,0,0,0.06),0_30px_60px_-30px_rgba(14,14,14,0.35)] ring-1 ring-black/[0.05]", className)}>
      {title && (
        <div className="flex items-center gap-2 border-b border-black/[0.06] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden><i className="h-2 w-2 rounded-full bg-black/10" /><i className="h-2 w-2 rounded-full bg-black/10" /><i className="h-2 w-2 rounded-full bg-black/10" /></span>
          <span className="ml-2 text-[11px] font-medium text-nx-body">{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}

const Bar = ({ w, className }: { w: string; className?: string }) => <span className={cn("block h-2 rounded-full bg-black/[0.08]", className)} style={{ width: w }} />;

function Chip({ children, tone = "grey" }: { children: React.ReactNode; tone?: "grey" | "blue" | "orange" | "green" }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium",
      tone === "grey" && "bg-black/[0.05] text-nx-body",
      tone === "blue" && "bg-nx-blue/10 text-nx-blue",
      tone === "orange" && "bg-nx-orange/10 text-nx-orange",
      tone === "green" && "bg-emerald-500/10 text-emerald-700")}>{children}</span>
  );
}

export function IllustrationLabel({ dark }: { dark?: boolean }) {
  return <span className={cn("nx-label absolute bottom-4 right-4 z-10 rounded-full px-2.5 py-1.5 text-[10px]", dark ? "bg-white/10 text-white/70" : "bg-white/80 text-nx-body backdrop-blur")}>Illustratie</span>;
}

/* ---------- Scènes ---------- */

/** Dome Auctions: omgeving per veiling, mails per taal, reacties vertaald terug. */
function DomeScene() {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#e9eef8_0%,#f4f4f4_60%)] p-[6%]">
      <Window title="Veiling · machines Noord-Italië" className="absolute left-[6%] top-[9%] w-[64%]">
        <div className="grid grid-cols-3 gap-2 p-4">
          {["Contacten", "Campagnes", "Kavels"].map((l) => (
            <div key={l} className="rounded-lg bg-nx-grey p-2.5"><span className="block text-[10px] text-nx-body">{l}</span><Bar w="60%" className="mt-2 h-2.5 bg-black/15" /></div>
          ))}
        </div>
        <div className="space-y-2 px-4 pb-4">
          {[["DE", "92%"], ["IT", "70%"], ["PL", "54%"], ["FR", "40%"]].map(([lang, w]) => (
            <div key={lang} className="flex items-center gap-3 rounded-lg border border-black/[0.06] px-3 py-2">
              <span className="w-6 text-[10.5px] font-semibold">{lang}</span><Bar w={w} className="bg-nx-blue/30" /><Chip tone="blue"><Languages className="h-3 w-3" />eigen taal</Chip>
            </div>
          ))}
        </div>
      </Window>
      <Window className="absolute bottom-[10%] right-[6%] w-[44%] p-4">
        <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-nx-blue" /><span className="text-[11px] font-medium">Reactie binnen · vertaald</span></div>
        <Bar w="90%" className="mt-3" /><Bar w="75%" className="mt-2" /><Bar w="50%" className="mt-2" />
        <div className="mt-3 flex gap-1.5"><Chip tone="green"><Check className="h-3 w-3" />bij de juiste veiling</Chip></div>
      </Window>
      <div className="absolute right-[10%] top-[14%] flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] font-medium shadow-lg"><Globe2 className="h-3.5 w-3.5 text-nx-orange" />Mailversie wacht op akkoord</div>
    </div>
  );
}

/** Upply Jobs: signalen, score per bedrijf, concept, Bullhorn-koppeling. */
function UpplyScene() {
  const rows = [["IT-infra · Antwerpen", 86, "Vacature op Jobat"], ["Netwerkbeheer · Gent", 74, "Nieuwe vestiging"], ["Datacenter · Mechelen", 61, "3 vacatures VDAB"], ["Cloud-partner · Brussel", 48, "Website gewijzigd"]] as const;
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#eef2ec_0%,#f4f4f4_65%)] p-[6%]">
      <Window title="Signalen vandaag" className="absolute left-[6%] top-[8%] w-[62%]">
        <ul className="divide-y divide-black/[0.06]">
          {rows.map(([name, score, sig]) => (
            <li key={name} className="flex items-center gap-3 px-4 py-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-nx-grey text-[10px] font-semibold">{name[0]}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[11.5px] font-medium">{name}</span><span className="block text-[10px] text-nx-body">{sig}</span></span>
              <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums", score > 70 ? "bg-nx-blue text-white" : "bg-nx-grey")}>{score}</span>
            </li>
          ))}
        </ul>
      </Window>
      <Window className="absolute bottom-[9%] right-[6%] w-[46%] p-4">
        <div className="flex items-center justify-between"><span className="text-[11px] font-medium">Concept eerste bericht</span><Chip tone="orange">concept</Chip></div>
        <Bar w="95%" className="mt-3" /><Bar w="85%" className="mt-2" /><Bar w="60%" className="mt-2" />
        <div className="mt-3 flex items-center gap-1.5 text-[10.5px] text-nx-body"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Score en notitie terug in Bullhorn</div>
      </Window>
    </div>
  );
}

/** Hey Nilo: WhatsApp-inbox met antwoorden uit kennisbank en overdracht. */
function NiloScene() {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#e7f3ee_0%,#f4f4f4_65%)] p-[6%]">
      <div className="absolute left-[8%] top-[7%] w-[40%] overflow-hidden rounded-[26px] bg-[#0f1714] p-2.5 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.55)]">
        <div className="rounded-[20px] bg-[#efeae2] p-3">
          <div className="mb-3 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white"><MessageCircle className="h-3.5 w-3.5" /></span><span className="text-[11px] font-semibold text-nx-ink">Nilo</span></div>
          <div className="ml-auto w-[80%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[10.5px] text-nx-ink">Hoe laat begint mijn dienst zaterdag?</div>
          <div className="mt-2 w-[85%] rounded-xl rounded-tl-sm bg-white px-3 py-2 text-[10.5px] text-nx-ink">Je dienst begint om 07:00. Wil je een herinnering op vrijdag?</div>
          <div className="ml-auto mt-2 w-[50%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[10.5px] text-nx-ink">Ja graag</div>
          <div className="mt-2 w-[70%] rounded-xl rounded-tl-sm bg-white px-3 py-2"><Bar w="80%" /><Bar w="55%" className="mt-1.5" /></div>
        </div>
      </div>
      <Window title="Dashboard · inbox" className="absolute bottom-[9%] right-[6%] w-[50%]">
        <ul className="divide-y divide-black/[0.06] text-[11px]">
          <li className="flex items-center gap-2 px-4 py-2.5"><Sparkles className="h-3.5 w-3.5 text-nx-blue" /><span className="flex-1">Beantwoord uit kennisbank</span><Chip tone="green">AI</Chip></li>
          <li className="flex items-center gap-2 px-4 py-2.5"><User className="h-3.5 w-3.5 text-nx-orange" /><span className="flex-1">Lastige vraag: overgedragen</span><Chip tone="orange">planner</Chip></li>
          <li className="flex items-center gap-2 px-4 py-2.5"><Star className="h-3.5 w-3.5 text-nx-body" /><span className="flex-1">Interesse in dienst geregistreerd</span><Chip>Fleks</Chip></li>
        </ul>
      </Window>
    </div>
  );
}

/** De Fotomeiden: website lezen, passend oordeel, eigen eerste zin. */
function FotomeidenScene() {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#f6ece6_0%,#f4f4f4_65%)] p-[6%]">
      <Window title="eventbureau-voorbeeld.be" className="absolute left-[6%] top-[8%] w-[56%]">
        <div className="h-[72px] bg-[linear-gradient(120deg,#2b2b2f,#55505a)]" />
        <div className="space-y-2 p-4"><Bar w="70%" className="h-3 bg-black/15" /><Bar w="95%" /><Bar w="88%" /><Bar w="60%" /></div>
      </Window>
      <Window className="absolute right-[6%] top-[20%] w-[42%] p-4">
        <span className="text-[11px] font-medium">Beoordeling</span>
        <div className="mt-2 flex flex-wrap gap-1.5"><Chip tone="green"><Check className="h-3 w-3" />past</Chip><Chip>bedrijfsevents</Chip><Chip>Antwerpen</Chip></div>
        <span className="mt-3 block text-[10px] text-nx-body">Recent project</span><Bar w="80%" className="mt-1.5" />
      </Window>
      <Window className="absolute bottom-[9%] left-[16%] w-[66%] p-4">
        <div className="flex items-center justify-between"><span className="text-[11px] font-medium">Persoonlijke eerste zin</span><Chip tone="blue"><Sparkles className="h-3 w-3" />voorbereid</Chip></div>
        <p className="mt-2 text-[11.5px] leading-snug text-nx-ink">"Jullie zomerevent aan het water zag er sterk uit. Wat als elke gast daar met een eigen polaroid naar huis was gegaan?"</p>
      </Window>
    </div>
  );
}

/** Oozy: actielijst met uitleg, WhatsApp-opvolging. */
function OozyScene() {
  const rows = [["Reageerde niet op uitnodiging", "Herinnering via WhatsApp", "orange"], ["CE-rijbewijs, past bij vacature", "Bel vandaag", "blue"], ["Eerdere kandidaat, nieuwe match", "Opnieuw benaderen", "grey"]] as const;
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#ece9f6_0%,#f4f4f4_65%)] p-[6%]">
      <Window title="Actielijst · vandaag" className="absolute left-[6%] top-[8%] w-[72%]">
        <ul className="divide-y divide-black/[0.06]">
          {rows.map(([why, next, tone], i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-nx-grey"><User className="h-3.5 w-3.5 text-nx-body" /></span>
              <span className="min-w-0 flex-1"><Bar w="45%" className="h-2.5 bg-black/15" /><span className="mt-1.5 block text-[10.5px] text-nx-body">Waarom nu: {why}</span></span>
              <Chip tone={tone}>{next}</Chip>
            </li>
          ))}
        </ul>
      </Window>
      <Window className="absolute bottom-[9%] right-[6%] w-[44%] p-4">
        <div className="flex items-center gap-2 text-[11px] font-medium"><MessageCircle className="h-3.5 w-3.5 text-emerald-600" />Voorkwalificatie</div>
        <div className="mt-3 space-y-1.5 text-[10.5px]"><p className="flex items-center gap-1.5"><Check className="h-3 w-3 text-emerald-600" />Rijbewijs C/CE</p><p className="flex items-center gap-1.5"><Check className="h-3 w-3 text-emerald-600" />Code 95</p><p className="flex items-center gap-1.5 text-nx-body"><span className="h-3 w-3 rounded-full border border-black/20" />Beschikbaarheid</p></div>
        <p className="mt-3 text-[10px] text-nx-body">Advies uitlegbaar · recruiter beslist</p>
      </Window>
    </div>
  );
}

/** TourDex: app met paspoort, redactiescherm. */
function TourdexScene() {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#f3efe2_0%,#f4f4f4_65%)] p-[6%]">
      <div className="absolute left-[10%] top-[7%] w-[34%] overflow-hidden rounded-[26px] bg-nx-ink p-2.5 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.55)]">
        <div className="rounded-[20px] bg-white p-3">
          <span className="text-[11px] font-semibold">Paspoort</span>
          <div className="mt-3 grid grid-cols-3 gap-1.5">{Array.from({ length: 9 }).map((_, i) => <span key={i} className={cn("aspect-square rounded-lg", i < 5 ? "bg-nx-orange/80" : "bg-nx-grey")} />)}</div>
          <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-nx-grey px-2 py-2 text-[10px]"><MapPin className="h-3 w-3 text-nx-orange" />Inchecken op locatie</div>
        </div>
      </div>
      <Window title="Redactie · kandidaten" className="absolute bottom-[9%] right-[6%] w-[52%]">
        <ul className="divide-y divide-black/[0.06] text-[11px]">
          <li className="flex items-center gap-2 px-4 py-2.5"><span className="flex-1"><Bar w="60%" className="bg-black/15" /></span><Chip tone="blue">Nieuw</Chip><Chip tone="green">goedkeuren</Chip></li>
          <li className="flex items-center gap-2 px-4 py-2.5"><span className="flex-1"><Bar w="50%" className="bg-black/15" /></span><Chip tone="orange">Trending</Chip><Chip>controleren</Chip></li>
          <li className="flex items-center gap-2 px-4 py-2.5"><span className="flex-1"><Bar w="40%" className="bg-black/15" /></span><Chip>Mogelijk gesloten</Chip></li>
        </ul>
      </Window>
    </div>
  );
}

/** Workflow & Operations: aanvraag uit mail, uitgelezen velden, ontbrekend veld gemarkeerd. */
function InboxScene() {
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#e9eef8_0%,#f4f4f4_65%)] p-[6%]">
      <Window title="Inbox · aanvragen" className="absolute left-[6%] top-[8%] w-[50%]">
        <div className="p-4">
          <div className="flex items-center gap-2 text-[11px] font-medium"><Mail className="h-3.5 w-3.5 text-nx-blue" />Offerteaanvraag</div>
          <Bar w="90%" className="mt-3" /><Bar w="80%" className="mt-2" /><Bar w="65%" className="mt-2" />
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-nx-grey px-2 py-1 text-[10px]"><Paperclip className="h-3 w-3" />artikellijst.xlsx</div>
        </div>
      </Window>
      <Window title="Klaargezet in ERP" className="absolute bottom-[9%] right-[6%] w-[54%]">
        <dl className="divide-y divide-black/[0.06] text-[11px]">
          {[["Klant", "gevonden", "green"], ["Artikelen", "12 regels", "green"], ["Leverdatum", "ontbreekt", "orange"], ["Prijsafspraak", "uit contract", "green"]].map(([k, v, t]) => (
            <div key={k} className="flex items-center justify-between px-4 py-2.5"><dt className="text-nx-body">{k}</dt><dd><Chip tone={t as "green" | "orange"}>{v}</Chip></dd></div>
          ))}
        </dl>
        <div className="flex items-center justify-between border-t border-black/[0.06] px-4 py-2.5 text-[10.5px]"><span className="text-nx-body">Medewerker controleert</span><span className="rounded-full bg-nx-ink px-2.5 py-1 font-medium text-white">Goedkeuren</span></div>
      </Window>
    </div>
  );
}

/** Platformen & Data: dashboard uit meerdere bronnen. */
function DashboardScene() {
  const bars = [38, 52, 46, 61, 58, 72, 66, 80];
  return (
    <div className="relative h-full w-full bg-[linear-gradient(160deg,#eceff3_0%,#f4f4f4_65%)] p-[6%]">
      <Window title="Overzicht operatie" className="absolute inset-x-[6%] top-[8%]">
        <div className="grid grid-cols-3 gap-2 p-4">
          {["ERP", "Webshop", "CRM"].map((s) => (<div key={s} className="rounded-lg bg-nx-grey p-2.5"><span className="block text-[10px] text-nx-body">Bron · {s}</span><Bar w="55%" className="mt-2 h-3 bg-black/15" /></div>))}
        </div>
        <div className="flex h-[110px] items-end gap-2 px-4 pb-4" aria-hidden>
          {bars.map((h, i) => <span key={i} className={cn("flex-1 rounded-t-md", i === bars.length - 1 ? "bg-nx-blue" : "bg-nx-blue/25")} style={{ height: `${h}%` }} />)}
        </div>
      </Window>
      <Window className="absolute bottom-[9%] right-[10%] w-[40%] p-4">
        <div className="flex items-center gap-2 text-[11px] font-medium"><TrendingUp className="h-3.5 w-3.5 text-nx-orange" />Signaal</div>
        <Bar w="85%" className="mt-3" /><Bar w="60%" className="mt-2" />
      </Window>
    </div>
  );
}

const scenes = {
  "dome-auctions": DomeScene,
  "upply-jobs": UpplyScene,
  "hey-nilo": NiloScene,
  "de-fotomeiden": FotomeidenScene,
  oozy: OozyScene,
  tourdex: TourdexScene,
  signals: UpplyScene,
  inbox: InboxScene,
  chat: NiloScene,
  dashboard: DashboardScene,
} as const;

export type SceneId = keyof typeof scenes;

/** Beeld voor een case of oplossing; vult zijn ouder. */
export function Scene({ id, className, label = true }: { id: SceneId; className?: string; label?: boolean }) {
  const S = scenes[id] ?? DashboardScene;
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} role="img" aria-label="Illustratie van het systeem">
      <S />
      {label && <IllustrationLabel />}
    </div>
  );
}
