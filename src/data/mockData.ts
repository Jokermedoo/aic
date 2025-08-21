// بيانات وهمية للتطوير
import { ChatMessage, Project, ChatSession } from '@/types';

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    content: 'مرحباً! أريد إنشاء موقع لشركة تقنية',
    sender: 'user',
    timestamp: new Date('2024-01-15T10:00:00'),
    type: 'text'
  },
  {
    id: '2',
    content: 'ممتاز! سأساعدك في إنشاء موقع احترافي لشركة تقنية. ما هو اسم الشركة ونوع الخدمات التي تقدمها؟',
    sender: 'assistant',
    timestamp: new Date('2024-01-15T10:00:30'),
    type: 'text'
  },
  {
    id: '3',
    content: 'اسم الشركة "تك سولوشنز" ونحن نقدم حلول البرمجة والتطوير',
    sender: 'user',
    timestamp: new Date('2024-01-15T10:01:00'),
    type: 'text'
  },
  {
    id: '4',
    content: 'رائع! سأقوم الآن بإنشاء موقع احترافي لشركة "تك سولوشنز". إليك المعاينة الأولية:',
    sender: 'assistant',
    timestamp: new Date('2024-01-15T10:01:30'),
    type: 'preview'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'موقع تك سولوشنز',
    description: 'موقع شركة تقنية متخصصة في البرمجة والتطوير',
    framework: 'react',
    language: 'typescript',
    createdAt: new Date('2024-01-15T10:00:00'),
    lastModified: new Date('2024-01-15T15:30:00'),
    code: [
      {
        path: 'src/App.tsx',
        content: `import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <Footer />
    </div>
  );
}

export default App;`,
        language: 'typescript'
      }
    ],
    previewUrl: 'https://preview.chat2site.dev/tech-solutions'
  },
  {
    id: '2',
    name: 'صفحة هبوط للمطعم',
    description: 'صفحة هبوط أنيقة لمطعم عربي',
    framework: 'html',
    language: 'javascript',
    createdAt: new Date('2024-01-14T14:20:00'),
    lastModified: new Date('2024-01-14T16:45:00'),
    code: [],
    previewUrl: 'https://preview.chat2site.dev/restaurant'
  }
];

export const mockChatSessions: ChatSession[] = [
  {
    id: '1',
    messages: mockChatMessages,
    project: mockProjects[0],
    createdAt: new Date('2024-01-15T10:00:00')
  }
];
