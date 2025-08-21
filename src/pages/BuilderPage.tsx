import React, { useEffect } from 'react';
import { useRouter } from '@/lib/router';
import { useChatSession } from '@/hooks/useChatSession';
import ChatInterface from '@/components/Builder/ChatInterface';
import CodePreview from '@/components/Builder/CodePreview';
import ProjectSettings from '@/components/Builder/ProjectSettings';
import { Loader2 } from 'lucide-react';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";

const BuilderPage: React.FC = () => {
  const { routeParams, navigate } = useRouter();
  const projectId = routeParams?.projectId;
  const initialPrompt = routeParams?.initialPrompt;

  const {
    project,
    messages,
    files,
    loading,
    error,
    sendMessage,
    updateProjectSettings,
  } = useChatSession(projectId, initialPrompt);

  useEffect(() => {
    // If the hook creates a new project, it will update the URL via the router.
    // This effect handles the case where the user lands here without a project.
    if (!projectId && !initialPrompt && !loading && messages.length === 0) {
      // The page is ready to create a new project on the first message.
    }
  }, [projectId, initialPrompt, loading, messages, navigate]);

  if (loading && !project) {
    return (
      <div className="h-[calc(100vh-12rem)] flex items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">
          {initialPrompt ? 'جاري إنشاء مشروعك الأول...' : 'جاري تحميل المشروع...'}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[calc(100vh-12rem)] flex items-center justify-center text-destructive">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-12rem)]">
      <ResizablePanelGroup direction="horizontal" className="h-full rounded-lg border">
        <ResizablePanel defaultSize={25} minSize={20}>
          <ChatInterface
            messages={messages}
            onSendMessage={sendMessage}
            isLoading={loading}
          />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50} minSize={30}>
          <CodePreview files={files} />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={25} minSize={20}>
          {project && (
            <ProjectSettings
              project={project}
              onSettingsChange={updateProjectSettings}
            />
          )}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};

export default BuilderPage;
