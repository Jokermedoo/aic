import React from 'react';
import { MessageSquare, Github, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* معلومات الشركة */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MessageSquare className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Chat2Site</span>
            </div>
            <p className="text-sm text-muted-foreground">
              منصة ذكية لتحويل المحادثات إلى مواقع ومشاريع برمجية جاهزة بشكل تلقائي
            </p>
          </div>

          {/* روابط سريعة */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">كيف يعمل</a></li>
              <li><a href="#" className="hover:text-foreground">الأسعار</a></li>
              <li><a href="#" className="hover:text-foreground">أمثلة</a></li>
              <li><a href="#" className="hover:text-foreground">المساعدة</a></li>
            </ul>
          </div>

          {/* الدعم */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">الدعم</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">مركز المساعدة</a></li>
              <li><a href="#" className="hover:text-foreground">التوثيق</a></li>
              <li><a href="#" className="hover:text-foreground">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-foreground">البلاغات</a></li>
            </ul>
          </div>

          {/* وسائل التواصل */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">تابعنا</h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Chat2Site. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
