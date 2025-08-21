/*
# [User Integration and Row Level Security]
This migration integrates user authentication with the data structure and enables Row Level Security (RLS) to ensure data privacy.

## Query Description:
- **Adds `user_id` column:** Links projects to the user who created them.
- **Enables RLS:** Restricts data access so users can only see and manage their own projects, files, and messages.
- **Creates Security Policies:** Defines specific rules for SELECT, INSERT, UPDATE, and DELETE operations on all relevant tables.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "High"
- Requires-Backup: true
- Reversible: false (without data loss)

## Structure Details:
- **`projects` table:** `user_id` column added, RLS enabled, policies created.
- **`project_files` table:** RLS enabled, policies created.
- **`chat_messages` table:** RLS enabled, policies created.

## Security Implications:
- RLS Status: Enabled on all user-data tables.
- Policy Changes: Yes, new policies are created for all CRUD operations.
- Auth Requirements: A valid, authenticated user JWT is now required for almost all data operations.

## Performance Impact:
- Indexes: An index is added to the `user_id` column for faster lookups.
- Estimated Impact: Minimal performance impact on queries, but significant security improvement.
*/

-- 1. Add user_id to projects table
alter table public.projects
add column if not exists user_id uuid references auth.users(id) on delete cascade;

-- Create an index for faster queries
create index if not exists projects_user_id_idx on public.projects (user_id);

-- 2. Enable RLS for all relevant tables
alter table public.projects enable row level security;
alter table public.project_files enable row level security;
alter table public.chat_messages enable row level security;

-- 3. Create RLS policies for the 'projects' table
drop policy if exists "Users can view their own projects." on public.projects;
create policy "Users can view their own projects."
on public.projects for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own projects." on public.projects;
create policy "Users can insert their own projects."
on public.projects for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own projects." on public.projects;
create policy "Users can update their own projects."
on public.projects for update
using (auth.uid() = user_id);

drop policy if exists "Users can delete their own projects." on public.projects;
create policy "Users can delete their own projects."
on public.projects for delete
using (auth.uid() = user_id);


-- 4. Create RLS policies for the 'project_files' table
drop policy if exists "Users can view files for their own projects." on public.project_files;
create policy "Users can view files for their own projects."
on public.project_files for select
using (exists (
  select 1 from projects
  where projects.id = project_files.project_id and projects.user_id = auth.uid()
));

drop policy if exists "Users can insert files for their own projects." on public.project_files;
create policy "Users can insert files for their own projects."
on public.project_files for insert
with check (exists (
  select 1 from projects
  where projects.id = project_files.project_id and projects.user_id = auth.uid()
));

drop policy if exists "Users can update files for their own projects." on public.project_files;
create policy "Users can update files for their own projects."
on public.project_files for update
using (exists (
  select 1 from projects
  where projects.id = project_files.project_id and projects.user_id = auth.uid()
));

drop policy if exists "Users can delete files for their own projects." on public.project_files;
create policy "Users can delete files for their own projects."
on public.project_files for delete
using (exists (
  select 1 from projects
  where projects.id = project_files.project_id and projects.user_id = auth.uid()
));


-- 5. Create RLS policies for the 'chat_messages' table
drop policy if exists "Users can view messages for their own projects." on public.chat_messages;
create policy "Users can view messages for their own projects."
on public.chat_messages for select
using (exists (
  select 1 from projects
  where projects.id = chat_messages.project_id and projects.user_id = auth.uid()
));

drop policy if exists "Users can insert messages for their own projects." on public.chat_messages;
create policy "Users can insert messages for their own projects."
on public.chat_messages for insert
with check (exists (
  select 1 from projects
  where projects.id = chat_messages.project_id and projects.user_id = auth.uid()
));
