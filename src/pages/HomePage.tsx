import React from 'react';
import HeroSection from '@/components/Home/HeroSection';
import FeaturesSection from '@/components/Home/FeaturesSection';
import HowItWorksSection from '@/components/Home/HowItWorksSection';
import TestimonialsSection from '@/components/Home/TestimonialsSection';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-20 md:space-y-32">
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <TestimonialsSection />
    </div>
  );
};

export default HomePage;
