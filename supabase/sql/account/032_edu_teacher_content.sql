-- 032: Vlastní obsah učitelů VeVit Edu pro školy (plán docs/aifb/PLAN-UCITEL.md, U2–U6).
-- Cvičení, teorie a kurzy učitele; sdílení do komunity se schválením (R7) a nahlášením.
-- Položka má v zadání, odemčení a průběhu id „t-<uuid>“, proto se rozšiřují kontroly lesson_id.
-- Přístup jen ze serveru (service_role), stejně jako migrace 025 a 029. Lze spustit opakovaně.

begin;

create table if not exists public.edu_teacher_items (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null references public.users(id) on delete cascade,
  school_id uuid references public.edu_schools(id) on delete set null,
  kind text not null check (kind in ('exercise', 'theory', 'course')),
  category text not null check (category in ('zs1', 'zs2', 'ss')),
  title text not null check (length(title) between 1 and 120),
  body jsonb not null check (jsonb_typeof(body) = 'object' and pg_column_size(body) <= 65536),
  -- manual = napsal učitel, workbook = návrh AI z pracovního sešitu (U4), community = kopie z komunity (U3)
  source text not null default 'manual' check (source in ('manual', 'workbook', 'community')),
  -- private → pending (žádost o sdílení) → shared / rejected; sdílet nejde kurz ani kopii z komunity
  shared text not null default 'private' check (shared in ('private', 'pending', 'shared', 'rejected')),
  shared_at timestamptz,
  reviewed_by text references public.users(id) on delete set null,
  review_note text check (review_note is null or length(review_note) <= 500),
  copied_from uuid references public.edu_teacher_items(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  check (shared = 'private' or (kind <> 'course' and source <> 'community'))
);
create index if not exists edu_teacher_items_owner_idx on public.edu_teacher_items (owner_id, updated_at desc) where archived_at is null;
create index if not exists edu_teacher_items_shared_idx on public.edu_teacher_items (shared, category, kind) where archived_at is null and shared in ('pending', 'shared');
alter table public.edu_teacher_items enable row level security;

-- Nahlášení sdílené položky (jeden učitel jednou); správce VeVit je vidí ve frontě komunity.
create table if not exists public.edu_teacher_item_reports (
  item_id uuid not null references public.edu_teacher_items(id) on delete cascade,
  user_id text not null references public.users(id) on delete cascade,
  reason text not null check (length(reason) between 1 and 500),
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  primary key (item_id, user_id)
);
alter table public.edu_teacher_item_reports enable row level security;

-- Zadání, odemčení a průběh přijímají i vlastní položky učitele.
alter table public.edu_class_unlocks drop constraint if exists edu_class_unlocks_lesson_id_check;
alter table public.edu_class_unlocks add constraint edu_class_unlocks_lesson_id_check
  check (lesson_id ~ '^(zs1|zs2|ss)-[a-z0-9-]+-(teorie|cv[1-5])$' or lesson_id ~ '^t-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');
alter table public.edu_class_assignments drop constraint if exists edu_class_assignments_lesson_id_check;
alter table public.edu_class_assignments add constraint edu_class_assignments_lesson_id_check
  check (lesson_id ~ '^(zs1|zs2|ss)-[a-z0-9-]+-(teorie|cv[1-5])$' or lesson_id ~ '^t-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');
alter table public.edu_lesson_progress drop constraint if exists edu_lesson_progress_lesson_id_check;
alter table public.edu_lesson_progress add constraint edu_lesson_progress_lesson_id_check
  check (lesson_id ~ '^(zs1|zs2|ss|kurz)-[a-z0-9-]+-(teorie|cv[1-5])$' or lesson_id ~ '^t-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$');

-- ── Přístup jen pro server ─────────────────────────────────────────────────
revoke all on table public.edu_teacher_items, public.edu_teacher_item_reports from anon, authenticated;
grant all on table public.edu_teacher_items, public.edu_teacher_item_reports to service_role;

commit;
