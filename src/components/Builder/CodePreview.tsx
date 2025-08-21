import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ProjectFile } from '@/types';
import LivePreview from './LivePreview';
import { toast } from 'sonner';
import { 
  Eye, 
  Code, 
  Copy, 
  FileCode,
  FileTerminal
} from 'lucide-react';

interface CodePreviewProps {
  files: ProjectFile[];
}

const CodePreview: React.FC<CodePreviewProps> = ({ files }) => {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success('تم نسخ الكود إلى الحافظة!');
  };

  const getLanguageIcon = (language: string) => {
    const lang = language?.toLowerCase() || 'text';
    if (lang.includes('typescript') || lang.includes('tsx')) return 'TS';
    if (lang.includes('javascript') || lang.includes('jsx')) return 'JS';
    if (lang.includes('html')) return 'HT';
    if (lang.includes('css')) return 'CS';
    return 'FI';
  };
  
  const selectedFile = files[selectedFileIndex];

  return (
    <Card className="h-full flex flex-col">
      <Tabs defaultValue="preview" className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              معاينة مباشرة
            </TabsTrigger>
            <TabsTrigger value="code" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              عرض الكود
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="preview" className="flex-1 m-0">
          <LivePreview files={files} />
        </TabsContent>

        <TabsContent value="code" className="flex-1 flex flex-col m-0 p-4 space-y-4">
          {files.length > 0 ? (
            <>
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-2 pb-2">
                  {files.map((file, index) => (
                    <Button
                      key={file.id || index}
                      variant={selectedFileIndex === index ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedFileIndex(index)}
                      className="flex items-center gap-2 justify-start text-xs h-8"
                    >
                      <Badge variant="secondary" className="px-1">{getLanguageIcon(file.language)}</Badge>
                      <span className="truncate">{file.path.split('/').pop()}</span>
                    </Button>
                  ))}
                </div>
              </ScrollArea>

              <Card className="flex-1 flex flex-col">
                <div className="p-3 border-b flex items-center justify-between bg-muted/50">
                  <div className="flex items-center gap-2">
                    <FileCode className="h-4 w-4" />
                    <span className="text-sm font-mono">{selectedFile.path}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => copyToClipboard(selectedFile.content)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                
                <ScrollArea className="flex-1">
                  <pre className="p-4 text-sm overflow-x-auto h-full">
                    <code className={`language-${selectedFile.language}`}>
                      {selectedFile.content}
                    </code>
                  </pre>
                </ScrollArea>
              </Card>
            </>
          ) : (
            <div className="h-full flex items-center justify-center bg-muted/30 rounded-lg">
              <div className="text-center space-y-3 text-muted-foreground">
                <FileTerminal className="h-12 w-12 mx-auto" />
                <p className="text-lg font-medium">لا توجد ملفات بعد</p>
                <p className="text-sm">ابدأ المحادثة لإنشاء ملفات المشروع</p>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  );
};

export default CodePreview;
