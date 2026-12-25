-- The key stored in Vault stopped matching SUPABASE_SERVICE_ROLE_KEY inside the functions,
-- so both jobs were refused from 20 December 2026. They now also send X-Cron-Secret
-- (bot_config.cron_secret), the same secret seedsoul-bot-followups uses.

select cron.schedule(
  'origin-sequence-daily',
  '0 15 * * *',
  $cmd$
  SELECT net.http_post(
    url := 'https://pewgupxikbswhaqxjrwk.supabase.co/functions/v1/origin-sequence',
    body := '{"action":"run"}'::jsonb,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'service_role_key'),
      'X-Cron-Secret', (select value from public.bot_config where key = 'cron_secret')
    ),
    timeout_milliseconds := 120000
  );
  $cmd$
);

select cron.schedule(
  'oli-broadcast-weekly',
  '0 15 * * 1',
  $cmd$
  SELECT net.http_post(
    url := 'https://pewgupxikbswhaqxjrwk.supabase.co/functions/v1/oli-broadcast',
    body := '{}'::jsonb,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'X-Cron-Secret', (select value from public.bot_config where key = 'cron_secret')
    )
  );
  $cmd$
);
