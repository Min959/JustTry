-- Notebook review tracking: run once in Supabase SQL Editor.
create table if not exists public.notebook_review_history (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 session_id uuid not null,
 note_id uuid not null,
 note_title text not null default '',
 category text not null default '',
 subcategory text not null default '',
 remembered boolean not null,
 reviewed_at timestamptz not null default now()
);
create index if not exists notebook_review_history_user_reviewed_idx
 on public.notebook_review_history(user_id, reviewed_at desc);
create index if not exists notebook_review_history_user_session_idx
 on public.notebook_review_history(user_id, session_id);
alter table public.notebook_review_history enable row level security;
drop policy if exists "Users can manage own notebook review history" on public.notebook_review_history;
create policy "Users can manage own notebook review history"
 on public.notebook_review_history for all to authenticated
 using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.notebook_review_history to authenticated;
notify pgrst, 'reload schema';
