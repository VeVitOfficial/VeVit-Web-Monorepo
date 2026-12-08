-- Defense in depth: these tables already had RLS with no policies (no rows for anon/authenticated),
-- but kept table grants from Supabase defaults. Server code uses the service role only.
-- Applied to VeVit-database on 2026-12-09.
DO $$ DECLARE t text; s text; BEGIN
 FOREACH t IN ARRAY ARRAY['store_checkout_snapshots','store_payment_events','store_inventory_movements','store_download_entitlements'] LOOP
  EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  EXECUTE format('REVOKE ALL ON TABLE public.%I FROM PUBLIC, anon, authenticated', t);
  EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.%I TO service_role', t);
  s := pg_get_serial_sequence(format('public.%I', t), 'id');
  IF s IS NOT NULL THEN
   EXECUTE format('REVOKE ALL ON SEQUENCE %s FROM PUBLIC, anon, authenticated', s);
   EXECUTE format('GRANT USAGE, SELECT ON SEQUENCE %s TO service_role', s);
  END IF;
 END LOOP;
END $$;
