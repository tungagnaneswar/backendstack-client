'use client';

import dynamic from "next/dynamic";

const HeroSection = dynamic(() =>
  import("../components/hero").then((mod) => mod.HeroSection)
);
const SkillsCoursesSection = dynamic(() =>
  import("../components/skills-courses").then(
    (mod) => mod.SkillsCoursesSection
  )
);
const WhySection = dynamic(() =>
  import("../components/why").then((mod) => mod.WhySection)
);
const TestimonialsSection = dynamic(() =>
  import("../components/testimonials").then(
    (mod) => mod.TestimonialsSection
  )
);
const CTASection = dynamic(() =>
  import("../components/cta").then((mod) => mod.CTASection)
);

export function HomePage() {
  return (
    <>
      <HeroSection />
      <SkillsCoursesSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
