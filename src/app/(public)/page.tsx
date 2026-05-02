import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero";

const TrustSection = dynamic(() => import("@/components/sections/trust").then(mod => mod.TrustSection));
const SkillsCoursesSection = dynamic(() => import("@/components/sections/skills-courses").then(mod => mod.SkillsCoursesSection));
const ProductsSection = dynamic(() => import("@/components/sections/products").then(mod => mod.ProductsSection));
const WhySection = dynamic(() => import("@/components/sections/why").then(mod => mod.WhySection));
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials").then(mod => mod.TestimonialsSection));
const CTASection = dynamic(() => import("@/components/sections/cta").then(mod => mod.CTASection));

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
