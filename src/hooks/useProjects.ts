// Hook لإدارة قائمة المشاريع (لوحة التحكم)
import { useState, useEffect, useCallback } from 'react';
import { Project } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchProjects = useCallback(async () => {
    if (!user) {
      setProjects([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) {
        throw error;
      }

      setProjects(data || []);
    } catch (err: any) {
      console.error('Error fetching projects:', err);
      setError('فشل في تحميل المشاريع. يرجى المحاولة مرة أخرى.');
      toast.error('فشل في تحميل المشاريع');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const deleteProject = async (projectId: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', projectId);

      if (error) {
        throw error;
      }

      setProjects(prev => prev.filter(p => p.id !== projectId));
      toast.success('تم حذف المشروع بنجاح');
      return true;
    } catch (err: any) {
      console.error('Error deleting project:', err);
      toast.error('فشل في حذف المشروع');
      return false;
    }
  };
  
  const createProject = async (projectData: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'user_id'>): Promise<Project | null> => {
    if (!user) {
      toast.error("يجب تسجيل الدخول لإنشاء مشروع.");
      return null;
    }
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([{ ...projectData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      
      toast.success("تم إنشاء مشروع جديد بنجاح!");
      fetchProjects(); // Refresh the list
      return data;

    } catch (err: any) {
      console.error('Error creating project:', err);
      toast.error("فشل في إنشاء مشروع جديد.");
      return null;
    }
  };

  const updateProject = async (projectId: string, projectData: Partial<Project>): Promise<Project | null> => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update({ ...projectData, updated_at: new Date().toISOString() })
        .eq('id', projectId)
        .select()
        .single();
      
      if (error) throw error;

      toast.success("تم تحديث المشروع بنجاح");
      fetchProjects(); // Refresh the list
      return data;

    } catch (err: any) {
       console.error('Error updating project:', err);
       toast.error("فشل في تحديث المشروع.");
       return null;
    }
  };


  return {
    projects,
    loading,
    error,
    deleteProject,
    createProject,
    updateProject,
    refresh: fetchProjects,
  };
};
