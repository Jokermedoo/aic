import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import ProjectCard from '@/components/Dashboard/ProjectCard';
import { Project, ProjectFile } from '@/types';
import { useRouter } from '@/lib/router';
import { useProjects } from '@/hooks/useProjects';
import { toast } from 'sonner';
import JSZip from 'jszip';
import { supabase } from '@/lib/supabaseClient';
import {
  Plus,
  Search,
  Filter,
  SortAsc,
  FolderOpen,
  Loader2
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const DashboardPage: React.FC = () => {
  const { projects, loading, error, deleteProject } = useProjects();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date'>('date');
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const { navigate } = useRouter();

  const filteredProjects = projects
    .filter(project =>
      (project.name && project.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (project.description && project.description.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'name') {
        return (a.name || '').localeCompare(b.name || '', 'ar');
      }
      return new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime();
    });

  const handleEditProject = (project: Project) => {
    navigate('builder', { projectId: project.id });
  };

  const handleDownloadProject = async (project: Project) => {
    toast.loading(`جاري تجهيز مشروع "${project.name}" للتحميل...`);
    try {
      const { data: files, error } = await supabase
        .from('project_files')
        .select('*')
        .eq('project_id', project.id);

      if (error || !files || files.length === 0) {
        throw new Error('لم يتم العثور على ملفات للمشروع أو حدث خطأ.');
      }

      const zip = new JSZip();
      files.forEach((file: ProjectFile) => {
        zip.file(file.path, file.content);
      });

      const blob = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${project.name?.replace(/\s+/g, '_') || 'project'}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      toast.success(`تم تحميل مشروع "${project.name}" بنجاح!`);

    } catch (err: any) {
      console.error("Download error:", err);
      toast.error(err.message || "فشل تحميل المشروع.");
    }
  };

  const confirmDelete = async () => {
    if (projectToDelete) {
      await deleteProject(projectToDelete.id);
      setProjectToDelete(null);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center py-12 flex items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">جاري تحميل المشاريع...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12 text-destructive">
          <p>{error}</p>
        </div>
      );
    }

    if (filteredProjects.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEditProject}
              onDownload={handleDownloadProject}
              onDelete={setProjectToDelete}
            />
          ))}
        </div>
      );
    }

    return (
      <Card className="p-12">
        <div className="text-center space-y-4">
          <FolderOpen className="h-16 w-16 text-muted-foreground mx-auto" />
          <div>
            <h3 className="text-lg font-semibold">
              {searchTerm ? 'لا توجد نتائج' : 'لا توجد مشاريع بعد'}
            </h3>
            <p className="text-muted-foreground">
              {searchTerm 
                ? `لم نجد مشاريع تحتوي على "${searchTerm}"`
                : 'ابدأ بإنشاء مشروعك الأول'}
            </p>
          </div>
          {!searchTerm && (
            <Button
              onClick={() => navigate('builder')}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              إنشاء مشروع جديد
            </Button>
          )}
        </div>
      </Card>
    );
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">مشاريعي</h1>
            <p className="text-muted-foreground mt-1">
              إدارة ومتابعة جميع مشاريعك المنشئة من قاعدة البيانات
            </p>
          </div>
          <Button
            onClick={() => navigate('builder')}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            مشروع جديد
          </Button>
        </div>

        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="البحث في المشاريع..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortBy(sortBy === 'name' ? 'date' : 'name')}
                className="flex items-center gap-2"
              >
                <SortAsc className="h-4 w-4" />
                ترتيب حسب {sortBy === 'name' ? 'التاريخ' : 'الاسم'}
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                تصفية
              </Button>
            </div>
          </div>
        </Card>

        {renderContent()}
      </div>

      <AlertDialog open={!!projectToDelete} onOpenChange={(open) => !open && setProjectToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد تماماً؟</AlertDialogTitle>
            <AlertDialogDescription>
              هذا الإجراء لا يمكن التراجع عنه. سيؤدي هذا إلى حذف مشروع
              <span className="font-bold">"{projectToDelete?.name}"</span>
              بشكل دائم من قاعدة البيانات.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
              نعم، قم بالحذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default DashboardPage;
