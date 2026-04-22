"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { FadeIn } from "@/components/ui/motion-wrapper";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  {
    value: "10x",
    label: "Faster workflows",
    description: "Automate repetitive admin tasks",
  },
  {
    value: "90%",
    label: "Placement readiness",
    description: "Students prepared for interviews",
  },
  {
    value: "99.9%",
    label: "Uptime guarantee",
    description: "Enterprise-grade reliability",
  },
  {
    value: "4.9★",
    label: "User satisfaction",
    description: "Loved by students & administrators",
  },
];

function AnimatedMetric({ value, index }: { value: string; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1 + 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight"
    >
      {value}
    </motion.span>
  );
}

export function MetricsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
            Impact
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight">
            Numbers that{" "}
            <span className="text-neutral-400">speak louder</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {metrics.map((metric, i) => (
            <FadeIn key={metric.label} delay={i * 0.1}>
              <div className="text-center">
                <AnimatedMetric value={metric.value} index={i} />
                <p className="text-[15px] font-semibold text-neutral-800 mt-3 mb-1">
                  {metric.label}
                </p>
                <p className="text-[13px] text-neutral-400">
                  {metric.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
