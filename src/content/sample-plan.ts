/**
 * Voorbeeld van het korte AI-plan (spec 2026-11-04 §3, §5.4). Vervangt de voorbeeldanalyse.
 * Voorbeeldbedrijf, altijd gelabeld als "Voorbeeld" (geen "fictief"-taal, besluit Bart 2026-10-18). Kwalitatief: geen percentages, geen beloofde besparing.
 */

export interface SamplePlanItem {
  /** Het herhalende werk zoals het team het noemt. */
  werk: string;
  /** Wat we bouwen en wat het team daaraan heeft, kwalitatief. */
  aanpak: string;
  /** Dit pakken we als eerste aan. */
  eerst: boolean;
}

export interface SamplePlan {
  label: "Voorbeeld";
  title: string;
  company: string;
  items: SamplePlanItem[];
  nextStep: string;
  /** Labels in het document. */
  columns: { werk: string; aanpak: string };
  firstLabel: string;
  nextStepLabel: string;
  footnote: string;
}

export const samplePlan: SamplePlan = {
  label: "Voorbeeld",
  title: "Kort AI-plan",
  company: "Voorbeeldbedrijf · technische groothandel",
  columns: { werk: "Werk dat terugkomt", aanpak: "Wat we bouwen" },
  firstLabel: "Eerst",
  items: [
    {
      werk: "Offerteaanvragen uit de mail overtypen in het ERP",
      aanpak: "Aanvraag en bijlage uitlezen en als concept klaarzetten. De binnendienst controleert en verstuurt, en hoeft niet meer over te typen.",
      eerst: true,
    },
    {
      werk: "Klanten nabellen over ontbrekende gegevens",
      aanpak: "Signaleren wat ontbreekt en een conceptvraag aan de klant voorbereiden.",
      eerst: false,
    },
    {
      werk: "Openstaande offertes bijhouden in Excel",
      aanpak: "Eén overzicht van wat openstaat, met een seintje als opvolging nodig is.",
      eerst: false,
    },
  ],
  nextStepLabel: "Volgende stap",
  nextStep: "De offerte-intake inrichten met een vaste scope en prijs. Als die goed loopt, volgt het nabellen.",
  footnote: "In jullie plan staat jullie eigen werk.",
};
