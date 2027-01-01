-- Optimalizace VeVit-database podle Supabase advisors (1. 1. 2027).
-- Žádná aplikace nečte tuto databázi veřejným klíčem, server používá service role.

begin;

-- 1) Index ke každému cizímu klíči, který žádný nemá (mazání účtu, objednávky, spojování tabulek).
do $$
declare r record;
begin
  for r in
    select c.conrelid::regclass as tbl, cl.relname, c.conname,
           (select string_agg(quote_ident(a.attname), ', ' order by k.ord)
              from unnest(c.conkey) with ordinality k(attnum, ord)
              join pg_attribute a on a.attrelid = c.conrelid and a.attnum = k.attnum) as cols
    from pg_constraint c
    join pg_class cl on cl.oid = c.conrelid
    join pg_namespace n on n.oid = cl.relnamespace
    where c.contype = 'f' and n.nspname in ('public', 'games')
      and not exists (
        select 1 from pg_index i
        where i.indrelid = c.conrelid and i.indisvalid and i.indpred is null
          -- první sloupce indexu jsou právě sloupce cizího klíče
          and (string_to_array(i.indkey::text, ' ')::int2[])[1:cardinality(c.conkey)] @> c.conkey
      )
  loop
    execute format('create index if not exists %I on %s (%s)', left(r.conname, 58) || '_idx', r.tbl, r.cols);
  end loop;
end $$;

-- 2) Dva stejné indexy na sessions.expires_at, stačí jeden.
drop index if exists public.idx_sessions_expires;

-- 3) auth.uid() se vyhodnotí jednou za dotaz, ne pro každý řádek.
alter policy users_select_own on public.users using (id = (select auth.uid())::text);
alter policy users_update_own on public.users using (id = (select auth.uid())::text);
alter policy premium_subs_own on public.premium_subscriptions using (user_id = (select auth.uid())::text);
alter policy store_orders_own on public.store_orders using (user_id = (select auth.uid())::text);
alter policy store_order_items_own on public.store_order_items
  using (order_id in (select id from public.store_orders where user_id = (select auth.uid())::text));

-- 4) Klientské role: objednávky vůbec, veřejné číselníky a katalog jen ke čtení.
revoke all on public.store_orders, public.store_order_items from public, anon, authenticated;
revoke insert, update, delete, truncate, references, trigger
  on public.store_products, public.store_categories, public.level_thresholds, public.tier_prices
  from public, anon, authenticated;

-- Nové tabulky a funkce se klientským rolím samy neotevřou.
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke execute on functions from anon, authenticated;

-- 5) Prošlé jednorázové pokusy o přihlášení se dosud nikdy nemazaly.
select cron.schedule('vevit-auth-cleanup', '23 3 * * *', $job$
  delete from public.oauth_attempts where expires_at < now() - interval '7 days';
  delete from public.auth_challenges where expires_at < now() - interval '7 days';
$job$);

commit;
