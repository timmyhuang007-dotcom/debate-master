-- Run this in Supabase SQL Editor if new signups don't get a `public.profiles` row.
-- Safe to run more than once.

-- 1) Ensure the trigger function exists (matches app: insert into public.profiles)
create or replace function public.handle_new_user ()
  returns trigger
  language plpgsql
  security definer
  set search_path = public
  as $$
begin
  insert into public.profiles (id)
    values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

-- 2) Recreate trigger (name must match; fires after each new auth.users row)
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user ();

-- 3) Backfill profiles for users who signed up before the trigger existed
insert into public.profiles (id)
  select u.id
  from auth.users u
  where not exists (
    select 1
    from public.profiles 
    where p.id = u.id
  )
on conflict (id) do nothing;
