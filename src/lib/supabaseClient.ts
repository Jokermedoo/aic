import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';

// جلب متغيرات البيئة
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// التحقق من وجود المتغيرات
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL and Anon Key must be defined in .env file");
}

// إنشاء وتصدير عميل Supabase
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
