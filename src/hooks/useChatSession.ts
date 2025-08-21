import { useState, useEffect, useCallback } from 'react';
import { Project, ChatMessage, ProjectFile } from '@/types';
import { supabase } from '@/lib/supabaseClient';
import { ApiService } from '@/lib/api';
import { parseCodeResponse } from '@/lib/file-parser';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from '@/lib/router';
import { v4 as uuidv4 } from 'uuid';

export const useChatSession = (projectId?: string, initialPrompt?: string) => {
  const [project, setProject] = useState<Project | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const { navigate } = useRouter();

  const loadProject = useCallback(async (id: string) => {
    if (!user) {
      setError("المستخدم غير مسجل الدخول.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      toast.loading('جاري تحميل بيانات المشروع...');
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (projectError) {
        if (projectError.code === 'PGRST116') { // "The result contains 0 rows"
          throw new Error('لا يمكن العثور على المشروع أو لا تملك صلاحية الوصول إليه.');
        }
        throw projectError;
      }
      setProject(projectData);

      const { data: messagesData, error: messagesError } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('project_id', id)
        .order('created_at', { ascending: true });

      if (messagesError) throw messagesError;
      setMessages(messagesData);

      const { data: filesData, error: filesError } = await supabase
        .from('project_files')
        .select('*')
        .eq('project_id', id)
        .order('created_at', { ascending: true });
        
      if (filesError) throw filesError;
      setFiles(filesData);
      toast.success('تم تحميل المشروع بنجاح.');

    } catch (err: any) {
      console.error('Error loading project:', err);
      const errorMessage = err.message || 'فشل في تحميل بيانات المشروع.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const createNewProject = async (prompt: string): Promise<Project | null> => {
    if (!user) {
      toast.error("يجب تسجيل الدخول لإنشاء مشروع.");
      return null;
    }
    toast.loading('جاري إنشاء مشروع جديد...');
    const newProjectData = {
      name: `مشروع: ${prompt.substring(0, 30)}...`,
      description: prompt.substring(0, 100),
      framework: 'html',
      language: 'javascript',
      user_id: user.id,
    };
    const { data, error } = await supabase
      .from('projects')
      .insert(newProjectData)
      .select()
      .single();

    if (error) {
      toast.error('فشل في إنشاء مشروع جديد.');
      console.error(error);
      return null;
    }
    toast.success('تم إنشاء المشروع بنجاح!');
    setProject(data);
    navigate('builder', { projectId: data.id });
    return data;
  };

  const sendMessage = async (content: string) => {
    setLoading(true);
    let currentProject = project;

    try {
        if (!currentProject) {
            const newProject = await createNewProject(content);
            if (!newProject) {
                throw new Error("فشل إنشاء المشروع، لا يمكن إرسال الرسالة.");
            }
            currentProject = newProject;
        }
        
        const currentProjectId = currentProject.id;

        const userMessageForUI: ChatMessage = {
            id: uuidv4(),
            project_id: currentProjectId,
            content,
            sender: 'user',
            type: 'text',
            created_at: new Date().toISOString(),
        };
        setMessages(prev => [...prev, userMessageForUI]);

        await supabase.from('chat_messages').insert({ ...userMessageForUI, id: undefined, created_at: undefined });

        toast.info('جاري التحدث مع الذكاء الاصطناعي...');
        const aiResponseText = await ApiService.generateWebsite(content, currentProject.framework || 'html', currentProject.language || 'javascript');
        const parsedFiles = parseCodeResponse(aiResponseText);

        if (parsedFiles.length > 0) {
            toast.loading('جاري حفظ الملفات...');
            await supabase.from('project_files').delete().eq('project_id', currentProjectId);
            const filesToInsert = parsedFiles.map(file => ({ ...file, project_id: currentProjectId }));
            const { data: savedFiles, error: filesError } = await supabase.from('project_files').insert(filesToInsert).select();
            if (filesError) throw filesError;
            setFiles(savedFiles);
            toast.success('تم إنشاء الملفات بنجاح!');
        }

        const assistantMessageContent = parsedFiles.length > 0 
            ? `لقد قمت بتوليد ${parsedFiles.length} ملف. يمكنك معاينتها الآن.`
            : 'لم أتمكن من توليد ملفات. هل يمكنك التوضيح أكثر؟';
        
        const assistantMessage: Omit<ChatMessage, 'id' | 'created_at'> = {
            project_id: currentProjectId,
            content: assistantMessageContent,
            sender: 'assistant',
            type: 'preview'
        };

        const { data: savedAssistantMessage, error: assistantMessageError } = await supabase.from('chat_messages').insert(assistantMessage).select().single();
        if (assistantMessageError) throw assistantMessageError;
        setMessages(prev => [...prev, savedAssistantMessage]);

    } catch (err: any) {
        console.error('Send message error:', err);
        const errorMessage = err.message || 'حدث خطأ غير متوقع.';
        toast.error(errorMessage);
        if (currentProject) {
            const errorMsgToSave: Omit<ChatMessage, 'id' | 'created_at'> = {
                project_id: currentProject.id,
                content: errorMessage,
                sender: 'assistant',
                type: 'error'
            };
            const { data: savedErrorMsg } = await supabase.from('chat_messages').insert(errorMsgToSave).select().single();
            if (savedErrorMsg) setMessages(prev => [...prev, savedErrorMsg]);
        }
    } finally {
        setLoading(false);
    }
  };
  
  useEffect(() => {
    if (!user) {
        setLoading(false);
        return;
    }

    if (projectId) {
      if (!project || project.id !== projectId) {
        loadProject(projectId);
      }
    } else if (initialPrompt) {
      sendMessage(initialPrompt);
    } else {
      setProject(null);
      setMessages([]);
      setFiles([]);
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, user]);


  const updateProjectSettings = async (settings: Partial<Project>) => {
    if (!project) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .update({ ...settings, updated_at: new Date().toISOString() })
        .eq('id', project.id)
        .select()
        .single();
      
      if (error) throw error;
      setProject(data);
      toast.success('تم تحديث إعدادات المشروع.');
    } catch (err: any) {
      console.error('Error updating settings:', err);
      toast.error('فشل في تحديث الإعدادات.');
    } finally {
      setLoading(false);
    }
  };

  return { project, messages, files, loading, error, sendMessage, updateProjectSettings };
};
