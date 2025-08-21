import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/lib/router';
import { motion } from 'framer-motion';
import { ArrowRight, Bot } from 'lucide-react';

const HeroSection: React.FC = () => {
  const { navigate } = useRouter();
  const [prompt, setPrompt] = useState('');

  const handleStart = () => {
    // تمرير النص المكتوب إلى صفحة الإنشاء
    navigate('builder', { initialPrompt: prompt });
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* العنوان الرئيسي */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              وكيلك الذكي الشخصي
              <br />
              لإنشاء <span className="text-primary">مواقع الويب</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              تحدث مع وكيلنا الذكي، وهو سيقوم بتحويل أفكارك إلى مواقع وتطبيقات حقيقية. لا حاجة لكتابة أي كود.
            </p>
          </motion.div>

          {/* واجهة المحادثة التفاعلية */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 h-10 w-10 bg-primary rounded-full flex items-center justify-center z-10">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: أنشئ لي موقعاً لبيع القهوة مع معرض صور وقسم للتواصل..."
                className="w-full p-4 pr-12 rounded-lg border bg-background text-lg focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none shadow-lg"
                rows={3}
              />
            </div>
            <Button
              size="lg"
              onClick={handleStart}
              className="mt-4 w-full md:w-auto flex items-center space-x-2 rtl:space-x-reverse text-lg px-8 py-6"
            >
              <span>ابدأ الإنشاء الآن</span>
              <ArrowRight className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
