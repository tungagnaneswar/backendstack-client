"use client";

import { SectionWrapper } from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { Button } from "@/shared/ui/button";
import type { Plan } from "@/shared/api/catalog";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 0,
});

export function PricingSection({ plans }: { plans: Plan[] }) {
  if (!plans.length) return <p className="py-16 text-center">No plans are currently available.</p>;
  return (
    <SectionWrapper className="section-padding bg-card/30">
      <div className="container-page">
        <SectionHeader
          badge="Pricing"
          title="Simple, transparent"
          gradientText="pricing"
          subtitle="Prices are shown in Indian rupees."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="relative rounded-[var(--card-radius-lg)] p-8 transition-all duration-500 bg-card border border-border shadow-lg shadow-primary/15 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="mb-8">
                <h3
                  className="text-xl font-bold mb-2 text-foreground"
                >
                  {plan.display_name}
                </h3>
                <p
                  className="text-[14px] mb-6 text-muted-foreground"
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-4xl lg:text-5xl font-black tracking-tight text-foreground"
                  >
                    {inr.format(Number(plan.price_inr))}
                  </span>
                  <span className="text-[15px] font-medium text-muted-foreground">
                    / {plan.duration_days} days
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center bg-emerald-500/15">
                      <Check
                        className="w-3.5 h-3.5 text-emerald-400"
                      />
                    </div>
                    <span
                      className="text-[14px] font-medium text-muted-foreground"
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link href="/contact">
                <Button
                  className="w-full h-12 rounded-2xl text-[15px] font-bold transition-all duration-300 bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-lg hover:shadow-primary/25"
                >
                  Contact us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
