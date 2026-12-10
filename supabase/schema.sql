-- GuideMe (Supabase) : comptes des joueurs et mesure d'audience.
-- À coller dans Supabase › SQL Editor › New query › Run. Le script peut être relancé sans risque
-- (il ne supprime aucune donnée).

-- =====================================================================================
-- 1. Comptes : une ligne par joueur, lisible et modifiable par lui seul
-- =====================================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text check (char_length(name) <= 40),
  progress jsonb not null default '{}'::jsonb     -- { v, started, visited: { id: { on, at } }, todo: { … } }
    check (pg_column_size(progress) < 262144),    -- 256 Ko au plus (≈ 5 000 coches) : protège l'offre gratuite
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Lire mon profil" on public.profiles;
drop policy if exists "Créer mon profil" on public.profiles;
drop policy if exists "Modifier mon profil" on public.profiles;
create policy "Lire mon profil" on public.profiles for select using (auth.uid() = id);
create policy "Créer mon profil" on public.profiles for insert with check (auth.uid() = id);
create policy "Modifier mon profil" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Supprimer mon compte (Mon compte › Réglages, droit à l'effacement) : le compte et son profil disparaissent
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed'; end if;
  delete from auth.users where id = auth.uid(); -- le profil suit (on delete cascade)
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Match Léon vs Cornouaille (pop-up de géolocalisation) : nombre de comptes dans chaque camp.
-- Le camp est dans la progression du joueur (progress.team.id). Seuls les deux totaux sortent, lisibles par tous.
create or replace function public.team_score() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'leon', count(*) filter (where progress -> 'team' ->> 'id' = 'leon'),
    'cornouaille', count(*) filter (where progress -> 'team' ->> 'id' = 'cornouaille')
  ) from profiles
$$;
revoke all on function public.team_score() from public;
grant execute on function public.team_score() to anon, authenticated;

-- =====================================================================================
-- 2. Mesure d'audience (onglet App › Statistiques du Studio)
-- Respect de la vie privée (mesure exemptée de consentement, recommandations CNIL) :
-- - ni cookie, ni adresse IP, ni e-mail enregistrés ;
-- - visiteur et visite = identifiants tirés au hasard par le navigateur, gardés ici sous forme d'empreinte ;
-- - de l'adresse d'origine, seul le domaine est gardé (ex. instagram.com) ;
-- - pays estimé d'après le fuseau horaire du navigateur ;
-- - événements supprimés au bout de 25 mois (maximum CNIL).
-- Personne ne lit ni n'écrit la table directement : le site envoie ses événements par track(),
-- le Studio lit les chiffres par admin_stats(), réservé aux adresses de la table admins.
-- =====================================================================================
create table if not exists public.events (
  id bigint generated always as identity primary key,
  ts timestamptz not null default now(),
  day date not null default (now() at time zone 'Europe/Paris')::date,
  name text not null,                  -- view, cta, fiche, visit, todo, signup, geo
  label text not null default '',      -- bouton cliqué, fiche ouverte, endroit de la coche, ville (code INSEE:nom)…
  v int not null default 1,
  uid text not null default '',        -- visiteur (empreinte)
  sid text not null default '',        -- visite (empreinte)
  page text not null default '',       -- page vue (sans paramètres)
  ref text not null default '',        -- domaine d'origine
  src text not null default '', med text not null default '', camp text not null default '', -- campagne (utm)
  device text not null default '',     -- mobile, tablet, desktop
  country text not null default ''     -- code pays (FR, US…)
);
create index if not exists events_day on public.events (day, name);
create index if not exists events_sid on public.events (sid);
alter table public.events enable row level security; -- aucune règle d'accès : table fermée

create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security; -- table fermée, remplie à la main (voir docs/comptes.md)

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  -- Admin = compte réellement connecté (auth.uid), adresse confirmée, connexion Google, et adresse dans admins.
  -- Une inscription par e-mail avec la même adresse ne suffit donc pas.
  select exists (
    select 1 from auth.users u join admins a on a.email = lower(u.email)
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
      and coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) ? 'google'
  )
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Un événement envoyé par le site (texte JSON court) ; tout ce qui sort des clous est ignoré
create or replace function public.track(e jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  n text := lower(coalesce(e ->> 'n', ''));
  isview boolean := n = 'view';
  id_ok text := '^[A-Za-z0-9_-]{8,64}$';
  clean text := '[^a-z0-9:_./-]';
  utm text := '[^a-z0-9._ -]';
begin
  if length(e::text) > 2048 or n not in ('view', 'cta', 'fiche', 'visit', 'todo', 'signup', 'geo')
    or coalesce(e ->> 'u', '') !~ id_ok or coalesce(e ->> 's', '') !~ id_ok then return; end if;
  insert into events (name, label, v, uid, sid, page, ref, src, med, camp, device, country) values (
    n,
    left(regexp_replace(lower(coalesce(e ->> 'l', '')), clean, '', 'g'), 64),
    case when coalesce(e ->> 'v', '') ~ '^[0-9]{1,2}$' then greatest(1, least(50, (e ->> 'v')::int)) else 1 end,
    left(md5('u|' || (e ->> 'u')), 16),
    left(md5('s|' || (e ->> 's')), 16),
    case when isview then left(regexp_replace(lower(coalesce(e ->> 'pg', '')), '[^a-z0-9/_.-]', '', 'g'), 80) else '' end,
    case when isview then left(regexp_replace(regexp_replace(lower(coalesce(e ->> 'r', '')), '[^a-z0-9.-]', '', 'g'), '^www[.]', ''), 80) else '' end,
    case when isview then left(btrim(regexp_replace(lower(coalesce(e ->> 'us', '')), utm, '', 'g')), 60) else '' end,
    case when isview then left(btrim(regexp_replace(lower(coalesce(e ->> 'um', '')), utm, '', 'g')), 60) else '' end,
    case when isview then left(btrim(regexp_replace(lower(coalesce(e ->> 'uc', '')), utm, '', 'g')), 60) else '' end,
    case when e ->> 'd' in ('mobile', 'tablet', 'desktop') then e ->> 'd' else '' end,
    case when coalesce(e ->> 'c', '') ~ '^[A-Z]{2}$' then e ->> 'c' else '' end
  );
  if random() < 0.005 then delete from events where day < (now() - interval '25 months')::date; end if;
end $$;
revoke all on function public.track(jsonb) from public;
grant execute on function public.track(jsonb) to anon, authenticated;

-- Chiffres du Studio : période demandée (7 à 90 jours) et période précédente, pour comparer
create or replace function public.admin_stats(days int default 30) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  d int := greatest(7, least(90, coalesce(days, 30)));
  t date := (now() at time zone 'Europe/Paris')::date;
  f date := t - (d - 1);
  pf date := f - d;
  res jsonb;
begin
  if not is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  delete from events where day < (now() - interval '25 months')::date;
  select jsonb_build_object(
    'days', d, 'from', f, 'to', t, 'prevFrom', pf,
    'since', (select min(day) from events),
    'daily', coalesce((select jsonb_agg(x) from (
      select day, name, sum(v) as n from events where day >= pf group by day, name) x), '[]'),
    'visitors', coalesce((select jsonb_agg(x) from (
      select day, count(distinct uid) as n from events where day >= pf and name = 'view' group by day) x), '[]'),
    'sessions', coalesce((select jsonb_agg(x) from (
      select day, count(distinct sid) as n from events where day >= pf and name = 'view' group by day) x), '[]'),
    'uniques', coalesce((select jsonb_agg(x) from (
      select case when day >= f then 'cur' else 'prev' end as period, count(distinct uid) as n
      from events where day >= pf and name = 'view' group by 1) x), '[]'),
    'countries', coalesce((select jsonb_agg(x) from (
      select country, count(distinct uid) as visitors, count(distinct sid) as sessions, count(*) as views
      from events where day >= f and name = 'view' group by country order by visitors desc limit 120) x), '[]'),
    'labels', coalesce((select jsonb_agg(x) from (
      select name, label, sum(v) as n from events where day >= f and name <> 'view'
      group by name, label order by n desc limit 300) x), '[]'),
    'refs', coalesce((select jsonb_agg(x) from (
      select ref, count(*) as n from events where day >= f and name = 'view' and ref <> ''
      group by ref order by n desc limit 20) x), '[]'),
    'devices', coalesce((select jsonb_agg(x) from (
      select device, count(distinct uid) as n from events where day >= f and name = 'view' group by device) x), '[]'),
    'signups', coalesce((select jsonb_agg(x) from (
      select (created_at at time zone 'Europe/Paris')::date as day, count(*) as n
      from auth.users where created_at >= pf group by 1) x), '[]'),
    -- Provenance : chaque visite est rattachée à sa première page vue, avec ce qu'elle a donné ensuite
    'origins', coalesce((select jsonb_agg(x) from (
      with fv as (
        select distinct on (sid) sid, uid, ref, src, med, camp, page
        from events where day >= f and name = 'view' and sid <> '' order by sid, ts),
      c as (
        select sid, bool_or(name = 'fiche') as fiche, bool_or(name = 'visit') as visit, bool_or(name = 'signup') as signup
        from events where day >= f and sid <> '' group by sid)
      select fv.ref, fv.src, fv.med, fv.camp, fv.page, count(*) as sessions, count(distinct fv.uid) as visitors,
        count(*) filter (where c.fiche) as fiche, count(*) filter (where c.visit) as visit,
        count(*) filter (where c.signup) as signups
      from fv left join c using (sid)
      group by fv.ref, fv.src, fv.med, fv.camp, fv.page order by sessions desc limit 500) x), '[]')
  ) into res;
  return res;
end $$;
revoke all on function public.admin_stats(int) from public, anon;
grant execute on function public.admin_stats(int) to authenticated;

-- =====================================================================================
-- 3. Studio › App › Comptes et e-mails, Configuration (réservé aux adresses de la table admins)
-- =====================================================================================
-- Tous les comptes, connexion Google comprise : adresse e-mail, moyen de connexion, dates, progression
create or replace function public.admin_users() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  return coalesce((select jsonb_agg(x order by x.created_at desc) from (
    select u.id, lower(u.email) as email, u.created_at, u.last_sign_in_at,
      coalesce(u.raw_app_meta_data ->> 'provider', 'email') as provider,
      coalesce(u.raw_app_meta_data -> 'providers', '[]'::jsonb) as providers,
      coalesce(nullif(p.name, ''), u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', '') as name,
      (select count(*) from jsonb_each(coalesce(p.progress -> 'visited', '{}'::jsonb)) m where coalesce(m.value ->> 'on', 'true') <> 'false') as visited,
      (select count(*) from jsonb_each(coalesce(p.progress -> 'todo', '{}'::jsonb)) m where coalesce(m.value ->> 'on', 'true') <> 'false') as todo,
      p.progress -> 'team' ->> 'id' as team,
      p.progress -> 'city' ->> 'name' as city,
      p.updated_at as synced_at,
      exists (select 1 from admins a where a.email = lower(u.email)) as admin
    from auth.users u left join profiles p on p.id = u.id
    where u.email is not null) x), '[]'::jsonb);
end $$;
revoke all on function public.admin_users() from public, anon;
grant execute on function public.admin_users() to authenticated;

-- Studio › App › Classement : votes Léon / Cornouaille et villes de TOUS les joueurs, avec ou sans compte,
-- lus dans la mesure d'audience (25 mois au plus). Un visiteur = son dernier vote, sa dernière ville.
-- (Le navigateur de l'administrateur et le mode test n'envoient rien : tes propres essais n'y figurent pas.)
create or replace function public.admin_geo() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  return jsonb_build_object(
    'votes', coalesce((select jsonb_object_agg(camp, n) from (
      select camp, count(*) as n from (
        select distinct on (uid) uid, substr(label, 6) as camp from events
        where name = 'cta' and label in ('camp-leon', 'camp-cornouaille') order by uid, ts desc) v
      group by camp) x), '{}'::jsonb),
    'cities', coalesce((select jsonb_agg(x order by x.visitors desc) from (
      select label, count(*) as visitors, max(ts) as last from (
        select distinct on (uid) uid, label, ts from events where name = 'geo' and label <> '' order by uid, ts desc) c
      group by label order by visitors desc limit 300) x), '[]'::jsonb),
    'located', (select count(distinct uid) from events where name = 'geo')
  );
end $$;
revoke all on function public.admin_geo() from public, anon;
grant execute on function public.admin_geo() to authenticated;

-- État de la base : version de ce script, présence des tables et fonctions, protections, derniers événements.
-- À chaque modification de ce fichier, augmenter « version » (et SCHEMA_VERSION dans src/admin/AppConfig.jsx).
create or replace function public.admin_health() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  return jsonb_build_object(
    'version', '2026-12-10.2',
    'me', lower(coalesce(auth.jwt() ->> 'email', '')),
    'tables', (select jsonb_object_agg(t, to_regclass('public.' || t) is not null) from unnest(array['profiles', 'events', 'admins']) t),
    'rls', (select jsonb_object_agg(c.relname, c.relrowsecurity) from pg_class c join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relname in ('profiles', 'events', 'admins')),
    'functions', (select jsonb_object_agg(f, to_regprocedure('public.' || f) is not null)
      from unnest(array['track(jsonb)', 'admin_stats(integer)', 'delete_my_account()', 'admin_users()', 'is_admin()', 'team_score()', 'admin_geo()']) f),
    'anon_track', has_function_privilege('anon', 'public.track(jsonb)', 'execute'),
    'anon_stats', has_function_privilege('anon', 'public.admin_stats(integer)', 'execute'),
    'users', (select count(*) from auth.users),
    'users_week', (select count(*) from auth.users where created_at >= now() - interval '7 days'),
    'profiles', (select count(*) from profiles),
    'admins', (select count(*) from admins),
    'events', (select count(*) from events),
    'events_day', (select count(*) from events where ts >= now() - interval '24 hours'),
    'last_event', (select max(ts) from events),
    'first_event', (select min(ts) from events)
  );
end $$;
revoke all on function public.admin_health() from public, anon;
grant execute on function public.admin_health() to authenticated;

-- Recharge le cache de l'API Supabase : les nouvelles fonctions sont visibles tout de suite.
notify pgrst, 'reload schema';
