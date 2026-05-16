-- Instagram workshop leads import (Jan–May 2026)
-- 101 unique emails, deduplicated, typos corrected
-- source=instagram: signed up via Instagram free workshop form

-- Add instagram to allowed sources
ALTER TABLE public.api_leads DROP CONSTRAINT IF EXISTS api_leads_source_check;
ALTER TABLE public.api_leads ADD CONSTRAINT api_leads_source_check
  CHECK (source IN ('portal', 'app', 'telegram', 'landing', 'web3forms', 'instagram'));

-- Rows removed: personal contact data is not kept in the repository.
