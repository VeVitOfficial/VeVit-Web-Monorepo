-- 034: úklid levelových ranků a časově omezený nováček.
--
-- - Ranky učeň, průzkumník, tvůrce, expert a mistr se ruší. Z levelových zůstává
--   jen legenda (level 75+).
-- - Nováček už není levelový rank: každý nový účet ho dostane při registraci
--   na 14 dní (user_ranks, source 'signup') a po vypršení sám zmizí
--   (user_rank_keys a user_permissions berou jen expires_at > now()).
--   V konzoli ho jde ručně prodloužit nebo odebrat.

begin;

-- Levelové ranky se nikomu nepřidělují ručně (user_ranks_check_kind), takže na ně
-- v user_ranks nic neukazuje.
delete from public.ranks where key in ('ucen', 'pruzkumnik', 'tvurce', 'expert', 'mistr');

update public.ranks set kind = 'program', min_level = null where key = 'novacek';

alter table public.user_ranks drop constraint user_ranks_source_check;
alter table public.user_ranks add constraint user_ranks_source_check
  check (source = any (array['manual', 'migration', 'class', 'school', 'signup']));

create or replace function public.grant_novacek_rank()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
begin
  insert into public.user_ranks (user_id, rank_key, source, granted_at, expires_at)
  values (new.id, 'novacek', 'signup', now(), coalesce(new.created_at, now()) + interval '14 days')
  on conflict (user_id, rank_key) do nothing;
  return new;
end $$;

revoke all on function public.grant_novacek_rank() from public, anon, authenticated;

drop trigger if exists users_grant_novacek on public.users;
create trigger users_grant_novacek
  after insert on public.users
  for each row execute function public.grant_novacek_rank();

-- Účty založené v posledních 14 dnech dostanou nováčka do konce svých 14 dní.
insert into public.user_ranks (user_id, rank_key, source, granted_at, expires_at)
select u.id, 'novacek', 'signup', u.created_at, u.created_at + interval '14 days'
from public.users u
where u.created_at > now() - interval '14 days'
on conflict (user_id, rank_key) do nothing;

commit;
