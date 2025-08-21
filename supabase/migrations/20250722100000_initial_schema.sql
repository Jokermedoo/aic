/*
# Initial Schema for Chat2Site

This script sets up the core database structure for the Chat2Site platform, including tables for projects, project files, and chat messages. It also establishes relationships between these tables and configures Row Level Security (RLS) to ensure data privacy and security for each user.

## Query Description: 
This operation will create three new tables (`projects`, `project_files`, `chat_messages`) and enable Row Level Security on them. This is a foundational step and is safe to run on a new database as it does not modify or delete any existing data. It prepares the database for user-specific data storage.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "Low"
- Requires-Backup: false
- Reversible: true (by dropping the tables)

## Structure Details:
- **Table `projects`**: Stores the main information for each website created by a user.
  - `id`, `user_id`, `name`, `description`, `framework`, `language`, `created_at`, `updated_at`
- **Table `project_files`**: Stores the code files associated with each project.
  - `id`, `project_id`, `path`, `content`, `language`, `created_at`, `updated_at`
- **Table `chat_messages`**: Stores the conversation history for each project build session.
  - `id`, `project_id`, `sender`, `content`, `created_at`

## Security Implications:
- RLS Status: Enabled on all three new tables.
- Policy Changes: Yes, new policies are created to restrict access.
- Auth Requirements: All policies require an authenticated user (`auth.uid()`) to access data. Users can only manage their own records.

## Performance Impact:
- Indexes: Primary keys and foreign keys are indexed by default, ensuring efficient joins and lookups.
- Triggers: No custom triggers are added.
- Estimated Impact: Minimal performance impact, as this is a structural setup for a new system.
*/

-- 1. PROJECTS TABLE
-- Stores the main information for each project.
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    framework TEXT NOT NULL,
    language TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS for projects table
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects
CREATE POLICY "Users can view their own projects" ON projects
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own projects" ON projects
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects" ON projects
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects" ON projects
    FOR DELETE USING (auth.uid() = user_id);

-- 2. PROJECT_FILES TABLE
-- Stores individual code files for each project.
CREATE TABLE project_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    path TEXT NOT NULL,
    content TEXT NOT NULL,
    language TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(project_id, path)
);

-- Enable RLS for project_files table
ALTER TABLE project_files ENABLE ROW LEVEL SECURITY;

-- RLS Policies for project_files
CREATE POLICY "Users can manage files for their own projects" ON project_files
    FOR ALL USING (auth.uid() = (SELECT user_id FROM projects WHERE id = project_id));

-- 3. CHAT_MESSAGES TABLE
-- Stores the conversation history for each project.
CREATE TABLE chat_messages (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    sender TEXT NOT NULL CHECK (sender IN ('user', 'assistant')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS for chat_messages table
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chat_messages
CREATE POLICY "Users can manage messages for their own projects" ON chat_messages
    FOR ALL USING (auth.uid() = (SELECT user_id FROM projects WHERE id = project_id));
