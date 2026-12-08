-- Tables from 202607290001/0002 and 202610200001/0004 had no RLS lines: service role only, like the
-- other store tables. Applied to VeVit-database on 2026-12-08 together with those migrations.
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['card_bin_cache','payment_jobs','store_security_rate_limits','store_download_grants'] LOOP
  EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  EXECUTE format('REVOKE ALL ON TABLE public.%I FROM PUBLIC, anon, authenticated', t);
 END LOOP;
 REVOKE ALL ON SEQUENCE public.payment_jobs_id_seq, public.store_download_grants_id_seq FROM PUBLIC, anon, authenticated;
 GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.card_bin_cache, public.payment_jobs, public.store_security_rate_limits, public.store_download_grants TO service_role;
 GRANT USAGE, SELECT ON SEQUENCE public.payment_jobs_id_seq, public.store_download_grants_id_seq TO service_role;
END $$;
