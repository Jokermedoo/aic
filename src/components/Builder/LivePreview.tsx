import React from 'react';
import { ProjectFile } from '@/types';
import { Card } from '@/components/ui/card';
import { Globe } from 'lucide-react';

interface LivePreviewProps {
  files: ProjectFile[];
}

const createPreviewHtml = (files: ProjectFile[]): string => {
  const htmlFile = files.find(f => f.path.endsWith('.html'));
  if (!htmlFile) {
    return `
      <body style="display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background-color: #0A0920; color: #A1A1AA; font-family: sans-serif;">
        <div style="text-align: center;">
          <h2 style="color: #E4E4E7;">لم يتم العثور على ملف HTML</h2>
          <p>تأكد من أن الذكاء الاصطناعي قام بإنشاء ملف <code>index.html</code></p>
        </div>
      </body>
    `;
  }

  let htmlContent = htmlFile.content;

  // Inject CSS
  const cssFiles = files.filter(f => f.path.endsWith('.css'));
  const cssLinks = cssFiles.map(file => `<style>${file.content}</style>`).join('\n');
  htmlContent = htmlContent.replace('</head>', `${cssLinks}</head>`);

  // Inject JS
  const jsFiles = files.filter(f => f.path.endsWith('.js'));
  const jsScripts = jsFiles.map(file => `<script type="module">${file.content}</script>`).join('\n');
  htmlContent = htmlContent.replace('</body>', `${jsScripts}</body>`);

  return htmlContent;
};

const LivePreview: React.FC<LivePreviewProps> = ({ files }) => {
  if (files.length === 0) {
    return (
      <Card className="h-full flex items-center justify-center bg-muted/30">
        <div className="text-center space-y-3 text-muted-foreground">
          <Globe className="h-12 w-12 mx-auto" />
          <p className="text-lg font-medium">المعاينة المباشرة</p>
          <p className="text-sm">سيتم عرض المعاينة هنا بعد إنشاء الملفات</p>
        </div>
      </Card>
    );
  }

  const srcDoc = createPreviewHtml(files);

  return (
    <iframe
      srcDoc={srcDoc}
      title="معاينة الموقع"
      sandbox="allow-scripts allow-same-origin"
      className="w-full h-full border-0 bg-white"
    />
  );
};

export default LivePreview;
