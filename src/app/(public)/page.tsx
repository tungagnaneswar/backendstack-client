import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero";

const SkillsCoursesSection = dynamic(() => import("@/components/sections/skills-courses").then(mod => mod.SkillsCoursesSection));
const WhySection = dynamic(() => import("@/components/sections/why").then(mod => mod.WhySection));
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials").then(mod => mod.TestimonialsSection));
const CTASection = dynamic(() => import("@/components/sections/cta").then(mod => mod.CTASection));

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SkillsCoursesSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}
