-- Telling voor de limieten op de openbare formulierfuncties
-- (supabase/functions/_shared/guard.ts). Bevat geen IP- of e-mailadressen,
-- alleen hashes. RLS staat aan zonder policies: alleen de service role
-- (de Edge Functions) kan lezen en schrijven.

CREATE TABLE IF NOT EXISTS public.mail_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  fn TEXT NOT NULL,
  ip_hash TEXT NOT NULL,
  email_hash TEXT
);

ALTER TABLE public.mail_events ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.mail_events FROM anon, authenticated;

CREATE INDEX IF NOT EXISTS idx_mail_events_fn_created ON public.mail_events(fn, created_at);
