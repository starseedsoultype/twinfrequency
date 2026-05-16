-- Historical leads import from Gmail/Web3Forms (15 May 2026)
-- 141 leads extracted from inbox by Olesya
-- source=web3forms distinguishes these from future portal/app leads

-- Expand source check constraint to allow 'web3forms'
ALTER TABLE public.api_leads DROP CONSTRAINT IF EXISTS api_leads_source_check;
ALTER TABLE public.api_leads ADD CONSTRAINT api_leads_source_check
  CHECK (source IN ('portal', 'app', 'telegram', 'landing', 'web3forms'));

-- Add unique constraint on email (api_leads table is empty at time of import)
ALTER TABLE public.api_leads ADD CONSTRAINT api_leads_email_unique UNIQUE (email);

-- Rows removed: personal contact data is not kept in the repository.
