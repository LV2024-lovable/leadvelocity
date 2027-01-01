export type CategoryId = "groothandels" | "importeurs-distributeurs" | "service-onderhoud" | "maatwerk-montage";
export type ProcessKey = "offerte-intake" | "aftersales" | "service-intake" | "project-intake";
export type CtaProcess = ProcessKey | "intake" | "opvolging" | "data" | "sales";
export type PackageId = "voorbereiden" | "werkstroom" | "opschalen" | "custom";
/** Voorbeelden op /voorbeelden (breed MKB); ook de ankers `/voorbeelden#<id>`. */
export type DemoId = "offerte" | "klantvraag" | "opvolging" | "rapportage" | "planning";
/** Demo's op de oude doelgroep- en campagnepagina's: één per proces. */
export type NicheDemoId = ProcessKey;
export type CampaignId = ProcessKey;
export type FaqId =
  | "eigendom" | "stoppen"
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
  /** Doelgroep in de kop "Wat we voor … bouwen." op de doelgroeppagina. */
  audience: string;
  /** 3–4 oplossingen die we voor deze doelgroep bouwen. */
  solutions: { title: string; line: string; decides: string }[];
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
  /** Microregel onder de primaire knop, bv. "20 minuten over je offertestroom · vrijblijvend". */
  ctaMicro: string;
  message: string;
  tasks: [string, string, string];
  faqIds: FaqId[];
  noindex: true;
};

export type FaqItem = { id: FaqId; q: string; a: string };

export type BranchId =
  | "technische-groothandel" | "transport-logistiek" | "import-distributie" | "service-onderhoud"
  | "maatwerk-montage" | "installatietechniek" | "productie-maakindustrie" | "werving-selectie" | "zakelijke-dienstverlening" | "bouw-afbouw";

/** Domeinen waarin we toepassingen bouwen; de filter op de branchepagina en de breedtecheck gebruiken ze. */
export type BranchDomain = "verkoop" | "aanvragen" | "klantcontact" | "operatie" | "inzicht" | "kennis";

/** Dossier van één branche op /voorbeelden/<id>; de volgorde van de velden volgt de pagina. */
export type Branch = {
  id: BranchId;
  name: string;
  /** Pas true na akkoord op de copy; dan ook de route in `indexableRoutes`. */
  indexable: boolean;
  /** Context voor het formulier; alleen als er een passende bestaande waarde is. */
  categoryId?: CategoryId;
  process?: CtaProcess;
  relatedDemo?: DemoId;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  sub: string;
  /** Regel op de kaart in het overzicht op /voorbeelden. */
  card: string;
  subsegments: string[];
  context: { title: string; body: string };
  pains: { title: string; body: string }[];
  /** Minstens vier domeinen per branche, waaronder verkoop: de pagina draait nooit om één toepassing (check-content). */
  solutions: {
    id: string;
    domain: BranchDomain;
    /** Dienstpagina (`/diensten/<slug>`) die deze toepassing uitdiept. De dienstpagina linkt vanzelf terug. */
    service?: string;
    /** Eerste indicatie, de scope ligt vast in het voorstel. */
    packageIds: PackageId[];
    title: string; problem: string; build: string; sources: string[]; decides: string; measures: string[];
  }[];
  /** Gepubliceerde cases met dezelfde techniek, ook uit een andere branche. Leeg = geen caseblok. */
  caseSlugs?: string[];
  example: { title: string; intro: string; steps: { actor: "system" | "team"; title: string; body: string }[] };
  build: {
    systems: { title: string; items: string[]; note: string };
    phases: { title: string; body: string }[];
  };
  practices: { title: string; body: string }[];
  notDoing: string[];
  firstStep: { title: string; body: string; packageId: PackageId };
  /** Vragen van deze branche; `faqIds` zijn algemene vragen die erachteraan komen. */
  faqs: { q: string; a: string }[];
  faqIds: FaqId[];
  sources: { label: string; url: string }[];
  closingH2: string;
};
