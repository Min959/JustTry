-- My English Notebook: private username-to-email mapping for username login.
-- Run this file in Supabase SQL Editor.
-- The username is prefilled. Replace YOUR_REGISTERED_EMAIL with the Email already registered in Supabase Auth before running the INSERT.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create table if not exists private.login_aliases (
  username text primary key,
  email text not null unique,
  created_at timestamptz not null default now(),
  constraint login_aliases_username_format check (username = lower(username) and username ~ '^[a-z][a-z0-9._-]{2,31}$')
);
alter table private.login_aliases enable row level security;
revoke all on table private.login_aliases from public, anon, authenticated;
grant select, insert, update, delete on table private.login_aliases to service_role;

-- Replace these values with your chosen username and the Email already registered in Supabase Auth.
insert into private.login_aliases (username, email)
values ('min_831652332', 'YOUR_REGISTERED_EMAIL')
on conflict (username) do update set email = excluded.email;


-- Expose only a service-role-only lookup RPC to PostgREST.
-- The private schema itself does not need to be exposed through the Data API.
create or replace function public.lookup_login_email(p_username text)
returns text
language sql
security definer
set search_path = ''
as $$
  select email
  from private.login_aliases
  where username = lower(p_username)
  limit 1;
$$;
revoke all on function public.lookup_login_email(text) from public, anon, authenticated;
grant execute on function public.lookup_login_email(text) to service_role;
