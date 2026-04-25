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
    color: "from-indigo-600 to-violet-600",
    shadow: "shadow-indigo-500/20",
  },
  {
    value: "90%",
    label: "Career readiness",
    description: "Students prepared for interviews",
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
  },
  {
    value: "99.9%",
    label: "Uptime guarantee",
    description: "Enterprise-grade reliability",
    color: "from-blue-500 to-indigo-500",
    shadow: "shadow-blue-500/20",
  },
  {
    value: "4.9★",
    label: "User satisfaction",
    description: "Loved by students & administrators",
    color: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-500/20",
  },
];

function AnimatedMetric({ value, index, color }: { value: string; index: number; color: string }) {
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
      className={`text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter bg-gradient-to-br ${color} bg-clip-text text-transparent`}
    >
      {value}
    </motion.span>
  );
}

export function MetricsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.03),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
            Impact
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight">
            Numbers that{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">speak louder</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {metrics.map((metric, i) => (
            <FadeIn key={metric.label} delay={i * 0.1}>
              <div className="text-center group">
                <div className="mb-4 transition-transform duration-500 group-hover:scale-110">
                  <AnimatedMetric value={metric.value} index={i} color={metric.color} />
                </div>
                <p className="text-[17px] font-bold text-slate-800 mt-4 mb-2">
                  {metric.label}
                </p>
                <p className="text-[14px] text-slate-500 leading-relaxed max-w-[200px] mx-auto">
                  {metric.description}
                </p>
                {/* Subtle colorful line */}
                <div className={`h-1 w-12 mx-auto mt-6 rounded-full bg-gradient-to-r ${metric.color} opacity-40 group-hover:w-20 group-hover:opacity-100 transition-all duration-500`} />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
