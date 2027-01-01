-- Terugbelverzoek vanaf de restaurantlanding (2027-01-01, akkoord Bart): intent 'callback' zonder e-mailadres en
-- zonder checkantwoorden, met telefoon en een optioneel klusje (note). Alleen versoepelingen en één nieuwe kolom;
-- bestaande rijen blijven geldig. RLS blijft aan zonder policies; schrijven alleen via de Edge Function niche-intake.
-- Toepassen alleen met akkoord van Bart, vóór de deploy van de nieuwe functieversie.

ALTER TABLE public.niche_requests DROP CONSTRAINT IF EXISTS niche_requests_intent_check;
ALTER TABLE public.niche_requests
  ADD CONSTRAINT niche_requests_intent_check CHECK (intent IN ('guide_email', 'session_request', 'callback'));

ALTER TABLE public.niche_requests ALTER COLUMN email DROP NOT NULL;
ALTER TABLE public.niche_requests ALTER COLUMN recommendations DROP NOT NULL;

ALTER TABLE public.niche_requests
  ADD COLUMN IF NOT EXISTS note TEXT CHECK (note IS NULL OR char_length(note) <= 300);

-- Een terugbelverzoek heeft altijd een telefoonnummer; de andere soorten houden een e-mailadres en aanbevelingen.
ALTER TABLE public.niche_requests DROP CONSTRAINT IF EXISTS niche_requests_contact_check;
ALTER TABLE public.niche_requests
  ADD CONSTRAINT niche_requests_contact_check CHECK (
    (intent = 'callback' AND phone IS NOT NULL)
    OR (intent <> 'callback' AND email IS NOT NULL AND recommendations IS NOT NULL)
  );
