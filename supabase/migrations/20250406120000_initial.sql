-- Schema, RLS, and profile bootstrap for Debate Masters.
-- Apply in Supabase SQL Editor or via: supabase db push (CLI).

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Scholar',
  tagline text not null default '',
  membership_label text not null default 'Member',
  win_streak int not null default 0,
  elo int not null default 1500,
  profile_avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.activity_items (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references public.profiles (id) on delete cascade,
  icon text not null,
  body text not null,
  time_label text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index activity_items_user_id_idx on public.activity_items (user_id);

create table public.historical_debates (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  opponent text not null,
  when_label text not null,
  outcome text not null check (outcome in ('VICTORY', 'DEFEAT')),
  elo_delta int not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index historical_debates_user_id_idx on public.historical_debates (user_id);

create table public.circle_peers (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references public.profiles (id) on delete cascade,
  handle text not null,
  avatar_url text not null,
  status text not null check (status in ('online', 'away')),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index circle_peers_user_id_idx on public.circle_peers (user_id);

create table public.tournaments (
  id text primary key,
  title text not null,
  dates text not null,
  description text not null,
  seats text not null,
  cta text not null,
  icon text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- New auth users: ensure a profile row exists
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user ()
  returns trigger
  language plpgsql
  security definer
  set search_path = public
  as $$
begin
  insert into public.profiles (id)
    values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user ();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;

alter table public.activity_items enable row level security;

alter table public.historical_debates enable row level security;

alter table public.circle_peers enable row level security;

alter table public.tournaments enable row level security;

-- Profiles: own row only
create policy "Users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid () = id);

create policy "Users can update own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid () = id)
  with check (auth.uid () = id);

-- User-scoped lists
create policy "Users can read own activity"
  on public.activity_items
  for select
  to authenticated
  using (auth.uid () = user_id);

create policy "Users can read own debates"
  on public.historical_debates
  for select
  to authenticated
  using (auth.uid () = user_id);

create policy "Users can read own circle"
  on public.circle_peers
  for select
  to authenticated
  using (auth.uid () = user_id);

-- Tournaments: any signed-in user can read the catalog
create policy "Authenticated users can read tournaments"
  on public.tournaments
  for select
  to authenticated
  using (true);
