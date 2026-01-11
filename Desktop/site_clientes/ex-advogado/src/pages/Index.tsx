import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import PracticeAreasSection from "@/components/home/PracticeAreasSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <PracticeAreasSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
