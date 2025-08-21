import React from 'react';
import { Card } from '@/components/ui/card';
import { MessageSquare, Zap, Download, Rocket } from 'lucide-react';

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      icon: MessageSquare,
      title: 'الخطوة 1: صف فكرتك',
      description: 'ابدأ محادثة مع وكيلنا الذكي. صف الموقع الذي تحلم به، ألوانه، أقسامه، ووظيفته. كلما كنت أكثر تفصيلاً، كانت النتيجة أفضل.',
    },
    {
      icon: Zap,
      title: 'الخطوة 2: التوليد الفوري',
      description: 'سيقوم وكيلنا الذكي بتحليل طلبك، وفهم متطلباتك، ثم يبدأ في كتابة الكود وإنشاء الملفات اللازمة لمشروعك في الوقت الفعلي.',
    },
    {
      icon: Download,
      title: 'الخطوة 3: المعاينة والتعديل',
      description: 'شاهد معاينة حية لموقعك أثناء إنشائه. يمكنك طلب تعديلات أو إضافة ميزات جديدة مباشرة من خلال المحادثة.',
    },
    {
      icon: Rocket,
      title: 'الخطوة 4: التحميل والنشر',
      description: 'عندما تكون راضياً عن النتيجة، قم بتحميل المشروع بالكامل بنقرة زر واحدة. الكود لك، ويمكنك نشره في أي مكان.',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            كيف يعمل <span className="text-primary">Chat2Site</span>؟
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            في أربع خطوات بسيطة، حوّل فكرتك من مجرد محادثة إلى مشروع متكامل جاهز للانطلاق.
          </p>
        </div>

        <div className="relative">
          {/* الخط الزمني */}
          <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-8">
                {/* يسار */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:order-1' : 'md:order-3'}`}>
                  <Card className="p-6 space-y-4 hover:shadow-primary/20 hover:shadow-lg transition-all">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{step.description}</p>
                  </Card>
                </div>

                {/* الأيقونة الوسطى */}
                <div className="w-full md:w-2/12 flex justify-center md:order-2">
                  <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold ring-8 ring-background z-10">
                    {index + 1}
                  </div>
                </div>

                {/* يمين (فارغ) */}
                <div className="w-full md:w-5/12 md:order-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
