import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'أحمد خالد',
      title: 'مطور مستقل',
      avatar: 'https://img-wrapper.vercel.app/image?url=https://randomuser.me/api/portraits/men/32.jpg',
      rating: 5,
      text: '"أداة مذهلة! وفرت عليّ ساعات من العمل في إعداد المشاريع الأولية. فكرة تحويل المحادثة إلى كود هي المستقبل."',
    },
    {
      name: 'فاطمة الزهراء',
      title: 'صاحبة متجر إلكتروني',
      avatar: 'https://img-wrapper.vercel.app/image?url=https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
      text: '"لم أكن أملك أي خبرة برمجية، لكن مع Chat2Site تمكنت من إنشاء صفحة هبوط لمتجري بنفسي. التجربة كانت سهلة وممتعة."',
    },
    {
      name: 'يوسف عبد الله',
      title: 'مدير تسويق',
      avatar: 'https://img-wrapper.vercel.app/image?url=https://randomuser.me/api/portraits/men/46.jpg',
      rating: 4,
      text: '"نستخدمه لإنشاء صفحات الهبوط لحملاتنا التسويقية بسرعة. المرونة والسرعة التي يوفرها لا مثيل لها."',
    },
  ];

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            ماذا يقول عملاؤنا؟
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            آراء حقيقية من مطورين وأصحاب أعمال يستخدمون Chat2Site يومياً.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                  {[...Array(5 - testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-muted-foreground/50" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  {testimonial.text}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
