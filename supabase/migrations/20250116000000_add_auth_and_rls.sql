/*
  # [إضافة نظام المصادقة وتأمين البيانات]
  هذا السكربت يقوم بتحديث قاعدة البيانات لربط المشاريع بالمستخدمين وتفعيل سياسات الأمان (RLS).

  ## وصف الاستعلام:
  - يضيف عمود `user_id` إلى جدول `projects` لربطه بجدول المستخدمين في Supabase.
  - يفعل سياسات الأمان على مستوى الصف (RLS) لجداول `projects`, `project_files`, `chat_messages`.
  - ينشئ سياسات تضمن أن كل مستخدم يمكنه الوصول إلى بياناته الخاصة فقط (إنشاء، قراءة، تحديث، حذف).
  - هذا التغيير ضروري لحماية خصوصية المستخدمين وبياناتهم.

  ## بيانات التعريف:
  - Schema-Category: "Structural"
  - Impact-Level: "High"
  - Requires-Backup: true
  - Reversible: false (يتطلب حذف السياسات والعمود يدوياً)

  ## تفاصيل الهيكل:
  - **جدول `projects`:** إضافة عمود `user_id`, تفعيل RLS, إضافة سياسات.
  - **جدول `project_files`:** تفعيل RLS, إضافة سياسات.
  - **جدول `chat_messages`:** تفعيل RLS, إضافة سياسات.

  ## الآثار الأمنية:
  - RLS Status: Enabled
  - Policy Changes: Yes
  - Auth Requirements: يتطلب وجود مستخدم مسجل للوصول للبيانات.

  ## التأثير على الأداء:
  - Indexes: إضافة فهرس على `user_id` في جدول `projects` لتحسين أداء الاستعلامات.
  - Estimated Impact: طفيف، حيث أن الاستعلامات ستكون مفلترة بناءً على المستخدم.
*/

-- الخطوة 1: إضافة عمود user_id إلى جدول المشاريع
alter table public.projects
  add column user_id uuid references auth.users (id) on delete cascade;

-- إضافة فهرس لتحسين الأداء
create index on public.projects (user_id);

-- الخطوة 2: تفعيل RLS على الجداول الرئيسية
alter table public.projects enable row level security;
alter table public.project_files enable row level security;
alter table public.chat_messages enable row level security;

-- الخطوة 3: إنشاء سياسات الأمان لجدول المشاريع
create policy "Allow individual access to own projects"
  on public.projects for all
  using (auth.uid() = user_id);

-- الخطوة 4: إنشاء سياسات الأمان لجدول ملفات المشاريع
create policy "Allow individual access to own project files"
  on public.project_files for all
  using ((select auth.uid() from public.projects where id = project_files.project_id) = auth.uid());

-- الخطوة 5: إنشاء سياسات الأمان لجدول رسائل الشات
create policy "Allow individual access to own chat messages"
  on public.chat_messages for all
  using ((select auth.uid() from public.projects where id = chat_messages.project_id) = auth.uid());
