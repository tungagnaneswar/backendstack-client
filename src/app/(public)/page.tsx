import { HeroSection } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust";
import { ProductsSection } from "@/components/sections/products";
import { SkillsCoursesSection } from "@/components/sections/skills-courses";
import { WhySection } from "@/components/sections/why";
import { MetricsSection } from "@/components/sections/metrics";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ProductsSection />
      <SkillsCoursesSection />
      <WhySection />
      <MetricsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
