import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Project } from '@/types';
import { 
  Calendar,
  Download,
  MoreVertical,
  Trash2,
  Edit,
  FileCode
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDownload: (project: Project) => void;
  onDelete: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onEdit,
  onDownload,
  onDelete
}) => {
  const getFrameworkIcon = (framework: string | null) => {
    switch (framework) {
      case 'react': return '⚛️';
      case 'vue': return '🟢';
      case 'next': return '⬛';
      case 'html': return '🌐';
      default: return '📄';
    }
  };

  const getLanguageIcon = (language: string | null) => {
    return language === 'typescript' ? '🟦' : '🟨';
  };
  
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'غير معروف';
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Card className="p-6 space-y-4 hover:shadow-lg transition-all group flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1 pr-4">
            <h3 className="text-lg font-semibold group-hover:text-primary transition-colors truncate">
              {project.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 h-10">
              {project.description}
            </p>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="shrink-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(project)}>
                <Edit className="h-4 w-4 ml-2" />
                فتح في المحرر
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDownload(project)}>
                <Download className="h-4 w-4 ml-2" />
                تحميل
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(project)} className="text-destructive focus:text-destructive">
                <Trash2 className="h-4 w-4 ml-2" />
                حذف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="flex items-center gap-1">
            <span>{getFrameworkIcon(project.framework)}</span>
            <span className="capitalize">{project.framework || 'غير محدد'}</span>
          </Badge>
          
          <Badge variant="outline" className="flex items-center gap-1">
            <span>{getLanguageIcon(project.language)}</span>
            <span className="capitalize">{project.language || 'غير محدد'}</span>
          </Badge>
        </div>
      </div>

      <div className="pt-4 border-t space-y-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            <span>آخر تعديل: {formatDate(project.updated_at)}</span>
          </div>
        </div>
        <Button
          onClick={() => onEdit(project)}
          className="w-full flex items-center gap-2"
        >
          <Edit className="h-4 w-4" />
          فتح المشروع
        </Button>
      </div>
    </Card>
  );
};

export default ProjectCard;
