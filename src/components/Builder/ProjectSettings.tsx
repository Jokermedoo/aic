import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Project } from '@/types';
import { toast } from 'sonner';
import { 
  Settings,
  Code, 
  Save
} from 'lucide-react';

interface ProjectSettingsProps {
  project: Project;
  onSettingsChange: (settings: Partial<Project>) => void;
}

const ProjectSettings: React.FC<ProjectSettingsProps> = ({
  project,
  onSettingsChange
}) => {
  // تم تقييد الخيارات لضمان عمل المعاينة المباشرة بشكل صحيح.
  // سيتم إضافة أطر عمل أخرى مثل React و Vue عندما يكون دعم المعاينة المباشرة لها متاحًا.
  const frameworks = [
    { id: 'html', name: 'HTML/CSS/JS', icon: '🌐' }
  ];

  const handleSave = () => {
    onSettingsChange({
      framework: project.framework,
      language: project.language,
    });
    toast.info("تم حفظ الإعدادات. سيتم استخدامها في المرة القادمة التي يتم فيها توليد الكود.");
  };

  return (
    <Card className="h-full flex flex-col">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          <h3 className="font-semibold">إعدادات المشروع</h3>
        </div>
      </div>

      <div className="p-4 space-y-6 flex-1">
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Code className="h-4 w-4" />
            إطار العمل (التقنية)
          </label>
          <div className="grid grid-cols-1 gap-2">
            {frameworks.map((fw) => (
              <Button
                key={fw.id}
                variant={project.framework === fw.id ? "default" : "outline"}
                size="sm"
                onClick={() => onSettingsChange({ framework: fw.id as Project['framework'], language: 'javascript' })}
                className="flex items-center gap-2"
              >
                <span>{fw.icon}</span>
                <span>{fw.name}</span>
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            ملاحظة: تم التركيز على HTML/JS لضمان دقة المعاينة المباشرة. سيتم دعم React و Vue قريباً.
          </p>
        </div>

        <Separator />

      </div>
      
      <div className="p-4 border-t mt-auto">
        <Button 
          onClick={handleSave}
          className="w-full flex items-center gap-2"
        >
          <Save className="h-4 w-4" />
          حفظ التغييرات
        </Button>
      </div>
    </Card>
  );
};

export default ProjectSettings;
