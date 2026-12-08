-- Comptes GuideMe (Supabase) : une ligne par joueur, lisible et modifiable par lui seul.
-- À coller une fois dans Supabase › SQL Editor › New query › Run.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text check (char_length(name) <= 40),
  progress jsonb not null default '{}'::jsonb     -- { v, started, visited: { id: { on, at } }, todo: { … } }
    check (pg_column_size(progress) < 262144),    -- 256 Ko au plus (≈ 5 000 coches) : protège l'offre gratuite
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Lire mon profil" on public.profiles for select using (auth.uid() = id);
create policy "Créer mon profil" on public.profiles for insert with check (auth.uid() = id);
create policy "Modifier mon profil" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
