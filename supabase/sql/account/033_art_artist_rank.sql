-- 033: VeVit Art – rank „artist“ pro uchazeče a umělce VeVit Art.
-- Rank dostane účet hned po odeslání přihlášky na vevit.art (/account/api/art-rank, source signup);
-- zamítnutému uchazeči ho admin odebere v konzoli (/account/admin).
-- Sekci /account/art (úprava uměleckého profilu a nabídky spolupráce) vidí jen platný rank
-- artist; kód kontroluje rank, ne oprávnění, aby ji neviděl každý admin s „*“. Oprávnění
-- art.profile je jen popisné. Data profilu a nabídek leží v Supabase projektu vevit-art.
-- Barva je zelená z webu vevit.art (VeVit Art).
insert into public.ranks (key, kind, min_level, tier_key, priority, color, permissions) values
  ('artist', 'program', null, null, 35, '#6cc99c', '{art.profile}')
on conflict (key) do update set
  kind = excluded.kind, priority = excluded.priority, color = excluded.color, permissions = excluded.permissions;
