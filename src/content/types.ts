export type CategoryId = "groothandels" | "importeurs-distributeurs" | "service-onderhoud" | "maatwerk-montage";
export type ProcessKey = "offerte-intake" | "aftersales" | "service-intake" | "project-intake";
export type ProcessFamilyId = "aanvragen-dossiers" | "communicatie-opvolging" | "data-inzicht" | "commerciele-voorbereiding";
export type CtaProcess = ProcessKey | "intake" | "opvolging" | "data" | "sales";
export type PackageId = "voorbereiden" | "werkstroom" | "opschalen" | "custom";
/** Voorbeelden op /voorbeelden (breed MKB); ook de ankers `/voorbeelden#<id>`. */
export type DemoId = "offerte" | "klantvraag" | "opvolging" | "rapportage" | "planning";
/** Demo's op de oude doelgroep- en campagnepagina's: één per proces. */
export type NicheDemoId = ProcessKey;
export type CampaignId = ProcessKey;
export type FaqId =
  | "software" | "zelfstandig" | "oplevert" | "kosten" | "maandelijks"
  | "uitbreiden" | "whatsapp" | "loont" | "veilig" | "ai" | "mensen"
  | "aannemen" | "chatgpt" | "erp-module" | "fouten" | "doorlooptijd" | "inzet" | "rommelig";
export type Evidence = "illustrative" | "verified" | "planned";

export type Package = {
  id: PackageId;
  name: string;
  setupFrom: number;
  monthlyFrom: number;
  promise: string;
  includes: string[];
  notIncluded: string[];
  changeHoursPerMonth?: number;
  badge?: "Aanbevolen start";
  ctaLabel: string;
};

export type Category = {
  id: CategoryId;
  name: string;
  /** Label van de keuzeknop op de homepage, bv. "offerteaanvragen". */
  heroNoun: string;
  /** Doelgroep in de homepage-kop "Jouw AI-partner voor …". */
  audience: string;
  /** 3–4 oplossingen die we voor deze doelgroep bouwen. */
  solutions: { title: string; line: string; decides: string; processId: ProcessFamilyId }[];
  cardLine: string;
  cardCta: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  sub: string;
  situations: [string, string, string];
  primaryCta: string;
  /** H2 van het slotblok (ClosingCta) op de doelgroeppagina, in de taal van de doelgroep. */
  closingH2: string;
  processKey: ProcessKey;
  demoId: NicheDemoId;
  tasks: string[];
  exampleFlow: string[];
  teamDecides: string;
  limits: string[];
  subsegments: string[];
  fit: string[];
  measures: string[];
  faqIds: FaqId[];
};

export type ProcessFamily = {
  id: ProcessFamilyId;
  name: string;
  cardLine: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  situation: string;
  input: string;
  output: string;
  modules: string[];
  result: string;
  humanLimit: string;
  neededInput: string[];
  /** 1–2 voorbeeldcategorieën. */
  categoryIds: [CategoryId] | [CategoryId, CategoryId];
  ctaProcess: CtaProcess;
  ctaLabel: string;
  demoId?: NicheDemoId;
  extraBlock?: { title: string; body: string };
};

export type DemoField = { label: string; value: string | null };

export type Demo = {
  id: DemoId;
  title: string;
  input: { channel: string; from: string; subject: string; body: string; fields: DemoField[] };
  prepared: { summary: string; present: string[]; missing: string[]; source?: string };
  next: { conceptTitle: string; concept: string; status: string; teamDecides: string };
  evidence: Evidence;
};

/** Demo op een doelgroep- of campagnepagina: dezelfde velden, plus id per proces en de doelgroep. */
export type NicheDemo = Omit<Demo, "id"> & { id: NicheDemoId; categoryId: CategoryId };

export type Campaign = {
  id: CampaignId;
  categoryId: CategoryId;
  demoId: NicheDemoId;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  sub: string;
  /** Microregel onder de primaire knop, bv. "20 minuten over jullie offertestroom · vrijblijvend". */
  ctaMicro: string;
  message: string;
  tasks: [string, string, string];
  faqIds: FaqId[];
  noindex: true;
};

export type FaqItem = { id: FaqId; q: string; a: string };
