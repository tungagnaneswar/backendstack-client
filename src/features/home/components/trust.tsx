"use client";

import {
  SectionWrapper,
} from "@/shared/ui/motion-wrapper";
import { Shield, Zap, Server, Award } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    label: "Trusted by Top institutions",
    description: "100+ colleges worldwide",
    bgColor: "bg-amber-500/15",
    iconColor: "text-amber-400",
    hoverBg: "hover:bg-amber-500/10",
  },
  {
    icon: Zap,
    label: "Fast & Reliable",
    description: "Sub-second response times, always",
    bgColor: "bg-yellow-500/15",
    iconColor: "text-yellow-400",
    hoverBg: "hover:bg-yellow-500/10",
  },
  {
    icon: Shield,
    label: "Enterprise Security",
    description: "SOC 2 compliant, end-to-end encrypted",
    bgColor: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10",
  },
  {
    icon: Server,
    label: "Modern Infrastructure",
    description: "Built on cloud-native architecture",
    bgColor: "bg-blue-500/15",
    iconColor: "text-blue-400",
    hoverBg: "hover:bg-blue-500/10",
  },
];

export function TrustSection() {
  return (
    <SectionWrapper className="section-padding border-t border-border bg-gradient-to-b from-background to-card/30">
      <div className="container-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className={`group text-center p-8 rounded-[var(--card-radius-lg)] ${item.hoverBg} hover:shadow-lg hover:shadow-primary/5 border border-transparent hover:border-border transition-all duration-300`}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${item.bgColor} group-hover:scale-110 transition-all duration-300 mb-5`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <h3 className="text-[15px] font-semibold text-foreground mb-2">
                {item.label}
              </h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
