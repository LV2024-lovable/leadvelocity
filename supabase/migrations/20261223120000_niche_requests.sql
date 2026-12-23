-- Niche-engine (build brief 2026-12-23 §8, §10): aanvragen vanuit de nichecheck en hun mailtaken.
-- Alleen toevoegingen; bestaande tabellen blijven ongemoeid. Schrijven gebeurt uitsluitend via de Edge Function
-- niche-intake met de service role. RLS staat aan zonder policies: anon en authenticated kunnen niets lezen of
-- schrijven. Toepassen alleen met akkoord van Bart (eerst lokaal/staging).

CREATE TABLE IF NOT EXISTS public.niche_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  request_id UUID NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  niche_slug TEXT NOT NULL CHECK (niche_slug ~ '^[a-z0-9-]{1,40}$'),
  usecase_id TEXT CHECK (usecase_id IS NULL OR usecase_id ~ '^[a-z0-9-]{1,60}$'),
  schema_version SMALLINT NOT NULL,
  content_version SMALLINT NOT NULL,
  intent TEXT NOT NULL CHECK (intent IN ('guide_email', 'session_request')),
  answers JSONB NOT NULL,
  -- Server-side opnieuw berekend, niet overgenomen van de browser.
  recommendations JSONB NOT NULL,
  email TEXT NOT NULL,
  name TEXT,
  company TEXT,
  phone TEXT,
  contact_preference TEXT NOT NULL DEFAULT 'email' CHECK (contact_preference IN ('email', 'bel')),
  privacy_version TEXT NOT NULL,
  marketing_opt_in BOOLEAN NOT NULL DEFAULT false,
  -- Bewijs van de keuze: wanneer en bij welke privacytekst. Alleen gevuld als marketing_opt_in = true.
  marketing_opt_in_at TIMESTAMPTZ,
  offer_version TEXT NOT NULL,
  -- Niet-persoonlijke attributie (utm_*, pagina).
  context JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'qualified', 'closed')),
  owner TEXT DEFAULT 'Lead Velocity',
  next_action TEXT,
  next_action_date DATE
);

CREATE INDEX IF NOT EXISTS idx_niche_requests_created ON public.niche_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_niche_requests_status ON public.niche_requests(status);
CREATE INDEX IF NOT EXISTS idx_niche_requests_niche ON public.niche_requests(niche_slug);

ALTER TABLE public.niche_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.niche_requests FROM anon, authenticated;

-- Mailtaken per aanvraag. Eén regel per soort; de idempotency key voorkomt dubbele verzending.
CREATE TABLE IF NOT EXISTS public.request_jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  request_id UUID NOT NULL REFERENCES public.niche_requests(request_id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('internal_notify', 'guide_email', 'session_confirm')),
  idempotency_key TEXT NOT NULL UNIQUE,
  -- pending: nog niet geprobeerd · sent: verstuurd · failed: mislukt (zonder retry) · uncertain: onbekend of het
  -- is aangekomen (nooit automatisch opnieuw) · skipped_testmode: testomgeving · skipped_limit: limiet of guard faalde.
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed', 'uncertain', 'skipped_testmode', 'skipped_limit')),
  attempts SMALLINT NOT NULL DEFAULT 0,
  next_retry_at TIMESTAMPTZ,
  last_safe_error TEXT,
  provider_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_request_jobs_request ON public.request_jobs(request_id);
CREATE INDEX IF NOT EXISTS idx_request_jobs_status ON public.request_jobs(status, created_at);

ALTER TABLE public.request_jobs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.request_jobs FROM anon, authenticated;
