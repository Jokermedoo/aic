import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Palette, 
  Smartphone, 
  Globe, 
  Zap, 
  Shield,
  Users,
  BarChart3
} from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Code,
      title: 'أكواد نظيفة',
      description: 'كود مُحسَّن ومنظم يتبع أفضل الممارسات في البرمجة',
      badge: 'تقني'
    },
    {
      icon: Palette,
      title: 'تصاميم احترافية',
      description: 'قوالب عصرية وجذابة قابلة للتخصيص بالكامل',
      badge: 'تصميم'
    },
    {
      icon: Smartphone,
      title: 'متجاوب تماماً',
      description: 'يعمل بشكل مثالي على جميع الأجهزة والشاشات',
      badge: 'UX'
    },
    {
      icon: Globe,
      title: 'دعم متعدد الأطر',
      description: 'React, Vue, HTML, Next.js وأطر عمل أخرى',
      badge: 'منصات'
    },
    {
      icon: Zap,
      title: 'سرعة البرق',
      description: 'مواقع محسنة للأداء مع سرعات تحميل فائقة',
      badge: 'أداء'
    },
    {
      icon: Shield,
      title: 'آمن ومحمي',
      description: 'كود آمن يتبع معايير الأمان الحديثة',
      badge: 'أمان'
    },
    {
      icon: Users,
      title: 'SEO محسن',
      description: 'محرك بحث محسن لظهور أفضل في نتائج البحث',
      badge: 'تسويق'
    },
    {
      icon: BarChart3,
      title: 'تحليلات مدمجة',
      description: 'تتبع الزوار والتفاعل مع أدوات التحليل',
      badge: 'إحصائيات'
    }
  ];

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            مميزات تجعل موقعك <span className="text-primary">استثنائياً</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            نحن نوفر لك كل ما تحتاجه لإنشاء موقع احترافي يلبي احتياجاتك ويفوق توقعاتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-all group">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {feature.badge}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
