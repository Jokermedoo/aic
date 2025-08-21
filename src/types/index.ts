// تعريف أنواع البيانات للمشروع
import { Database } from './supabase';

export type Project = Database['public']['Tables']['projects']['Row'];
export type ProjectFile = Database['public']['Tables']['project_files']['Row'];
export type ChatMessage = Database['public']['Tables']['chat_messages']['Row'];

export type Theme = 'light' | 'dark';
export type Language = 'ar' | 'en';

// تم إضافة هذا النوع لإصلاح خطأ في ملف البيانات الوهمية
export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  project: Project;
  createdAt: Date;
}
