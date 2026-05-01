import { HeroSection } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust";
import { SkillsCoursesSection } from "@/components/sections/skills-courses";
import { ProductsSection } from "@/components/sections/products";
import { WhySection } from "@/components/sections/why";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <SkillsCoursesSection />
      <ProductsSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
