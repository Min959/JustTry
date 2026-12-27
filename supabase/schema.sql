-- My English Notebook v2.0
-- Run this entire script in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.personal_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  category text not null default '生活與日常應用',
  subcategory text not null default '',
  title text not null,
  content text not null default '',
  tags text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Safe migration for an existing personal_notes table from the previous version.
alter table public.personal_notes add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.personal_notes add column if not exists category text not null default '生活與日常應用';
alter table public.personal_notes add column if not exists subcategory text not null default '';
alter table public.personal_notes add column if not exists title text not null default '';
alter table public.personal_notes add column if not exists content text not null default '';
alter table public.personal_notes add column if not exists tags text not null default '';
alter table public.personal_notes add column if not exists created_at timestamptz not null default now();
alter table public.personal_notes add column if not exists updated_at timestamptz not null default now();

update public.personal_notes set user_id = auth.uid() where user_id is null;
alter table public.personal_notes alter column user_id set default auth.uid();
alter table public.personal_notes enable row level security;

drop policy if exists "owner notes" on public.personal_notes;
drop policy if exists "Users can manage own personal notes" on public.personal_notes;
create policy "Users can manage own personal notes"
on public.personal_notes for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update, delete on public.personal_notes to authenticated;

-- Refresh PostgREST's schema cache so the browser API can see the table.
notify pgrst, 'reload schema';
