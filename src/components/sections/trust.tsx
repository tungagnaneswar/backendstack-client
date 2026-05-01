"use client";

import {
  SectionWrapper,
} from "@/components/ui/motion-wrapper";
import { Shield, Zap, Server, Award } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    label: "Trusted by Top institutions",
    description: "100+ colleges worldwide",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: Zap,
    label: "Fast & Reliable",
    description: "Sub-second response times, always",
    color: "from-yellow-500 to-amber-500",
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    icon: Shield,
    label: "Enterprise Security",
    description: "SOC 2 compliant, end-to-end encrypted",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: Server,
    label: "Modern Infrastructure",
    description: "Built on cloud-native architecture",
    color: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
];

export function TrustSection() {
  return (
    <SectionWrapper className="py-20 lg:py-28 border-t border-indigo-100/60 bg-gradient-to-b from-white to-indigo-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <div
              key={item.label}
              className="group text-center p-6 rounded-2xl hover:bg-white hover:shadow-lg hover:shadow-indigo-100/50 border border-transparent hover:border-indigo-100/60 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${item.bgColor} group-hover:scale-110 transition-all duration-300 mb-4`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <h3 className="text-[15px] font-semibold text-slate-800 mb-1.5">
                {item.label}
              </h3>
              <p className="text-[13px] text-slate-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
