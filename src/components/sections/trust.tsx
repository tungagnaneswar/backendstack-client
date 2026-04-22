"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Shield, Zap, Server, Award } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    label: "Trusted by ambitious institutions",
    description: "100+ schools and colleges across India",
  },
  {
    icon: Zap,
    label: "Fast & Reliable",
    description: "Sub-second response times, always",
  },
  {
    icon: Shield,
    label: "Enterprise Security",
    description: "SOC 2 compliant, end-to-end encrypted",
  },
  {
    icon: Server,
    label: "Modern Infrastructure",
    description: "Built on cloud-native architecture",
  },
];

export function TrustSection() {
  return (
    <SectionWrapper className="py-20 lg:py-28 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logos placeholder */}
        <p className="text-center text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-12">
          Trusted by forward-thinking institutions
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mb-16">
          {["IIT Delhi", "BITS Pilani", "VIT University", "NIT Trichy", "IIIT Hyderabad", "Manipal University"].map(
            (name) => (
              <div
                key={name}
                className="text-[15px] font-semibold text-neutral-300 hover:text-neutral-500 transition-colors duration-300 cursor-default"
              >
                {name}
              </div>
            )
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <div
              key={item.label}
              className="group text-center p-6 rounded-2xl hover:bg-neutral-50 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-neutral-200/70 transition-colors duration-300 mb-4">
                <item.icon className="w-5 h-5 text-neutral-700" />
              </div>
              <h3 className="text-[15px] font-semibold text-neutral-900 mb-1.5">
                {item.label}
              </h3>
              <p className="text-[13px] text-neutral-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
