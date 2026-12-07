-- 031: EveryTool Premium — samostatný tarif jen pro nástroje EveryTool.
-- 59 Kč / měsíc, 590 Kč / rok (vč. DPH), 200 AI dotazů denně, bez XP bonusu a slev ve Store.
--
-- Pořadí tarifů (sort_order) rozhoduje o oprávněních: user_permissions() dává členská
-- oprávnění všech tarifů s nižším nebo stejným sort_order a user_effective_tier() bere
-- nejvyšší sort_order. EveryTool proto musí být mezi free (0) a bronze, jinak by jeho
-- předplatitel dostal oprávnění VeVit Premium. Ostatní tarify se posunou o 1.
--

begin;

-- 1) Posun pořadí (sort_order je unique → přes dočasný offset).
update public.tiers set sort_order = sort_order + 100 where sort_order >= 1 and key <> 'everytool';
update public.tiers set sort_order = sort_order - 99  where sort_order >= 100;

insert into public.tiers (key, sort_order, xp_bonus_pct, ai_daily_limit, store_discount_pct, is_public, free_shipping)
values ('everytool', 1, 0, 200, 0, true, false)
on conflict (key) do update set
  sort_order = 1, xp_bonus_pct = 0, ai_daily_limit = 200, store_discount_pct = 0, is_public = true, free_shipping = false;

-- 2) Zobrazované ceny (Kč vč. DPH).
insert into public.tier_prices (tier, billing_cycle, price_czk) values
  ('everytool', 'monthly', 59.00),
  ('everytool', 'yearly', 590.00)
on conflict (tier, billing_cycle) do update set price_czk = excluded.price_czk;

-- 3) CHECK omezení se seznamem tarifů (katalog cen; případně users / premium_subscriptions)
--    rozšíříme o 'everytool'. Hledá omezení podle definice, ať nezáleží na jejich názvu.
do $$
declare
  c record;
begin
  for c in
    select con.conname, rel.relname, att.attname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace ns on ns.oid = rel.relnamespace
    join pg_attribute att on att.attrelid = rel.oid and att.attnum = any (con.conkey)
    where ns.nspname = 'public'
      and con.contype = 'c'
      and rel.relname in ('premium_price_catalog', 'users', 'premium_subscriptions')
      and pg_get_constraintdef(con.oid) ilike '%''bronze''%'
      and pg_get_constraintdef(con.oid) not ilike '%''everytool''%'
  loop
    execute format('alter table public.%I drop constraint %I', c.relname, c.conname);
    if c.relname = 'users' then
      execute format(
        'alter table public.%I add constraint %I check (%I in (''free'', ''everytool'', ''bronze'', ''silver'', ''gold'', ''platinum''))',
        c.relname, c.conname, c.attname);
    else
      execute format(
        'alter table public.%I add constraint %I check (%I in (''everytool'', ''bronze'', ''silver'', ''gold'', ''platinum''))',
        c.relname, c.conname, c.attname);
    end if;
  end loop;
end $$;

commit;

-- 4) Ceny ve Stripe (účet VeVit Technologies, live, CZK vč. DPH), vytvořeno 7. 12. 2026.
insert into public.premium_price_catalog
  (stripe_price_id, stripe_product_id, tier, billing_cycle, currency, amount_minor, active)
values
  ('price_1UjpNGAhGjmL798dq6DrwEPK', 'prod_VlM5xeNZNmNLRI', 'everytool', 'monthly', 'czk',  5900, true),
  ('price_1UjpNGAhGjmL798dsWSHssIv', 'prod_VlM5xeNZNmNLRI', 'everytool', 'yearly',  'czk', 59000, true)
on conflict (stripe_price_id) do update set
  stripe_product_id = excluded.stripe_product_id, tier = excluded.tier, billing_cycle = excluded.billing_cycle,
  currency = excluded.currency, amount_minor = excluded.amount_minor, active = true, updated_at = now();

-- Aplikováno na produkci 7. 12. 2026 (Supabase migrace 031_everytool_premium).
