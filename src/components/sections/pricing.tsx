"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    description: "Perfect for getting started with a single campus.",
    price: "₹4,999",
    period: "/month",
    features: [
      "Up to 500 students",
      "Basic placement tools",
      "Attendance tracking",
      "Email support",
      "Standard analytics",
      "Mobile app access",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Growth",
    description: "For institutions ready to scale their impact.",
    price: "₹14,999",
    period: "/month",
    features: [
      "Up to 5,000 students",
      "Advanced AI features",
      "Full placement suite",
      "Priority support",
      "Custom branding",
      "API access",
      "Multi-language support",
      "Advanced analytics",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For university groups and large institutions.",
    price: "Custom",
    period: "",
    features: [
      "Unlimited students",
      "Dedicated infrastructure",
      "Custom integrations",
      "24/7 phone support",
      "SLA guarantee",
      "Onsite training",
      "Data residency",
      "SSO & LDAP",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight mb-4">
            Simple, transparent{" "}
            <span className="text-neutral-400">pricing</span>
          </h2>
          <p className="text-[16px] text-neutral-500 leading-relaxed">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? "bg-neutral-900 text-white border-2 border-neutral-800 shadow-2xl shadow-neutral-900/20 scale-[1.02]"
                  : "bg-white border border-neutral-200/80 hover:shadow-lg hover:shadow-neutral-900/[0.04] hover:border-neutral-300"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-neutral-900 hover:bg-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </Badge>
              )}

              <div className="mb-8">
                <h3
                  className={`text-lg font-semibold mb-2 ${
                    plan.popular ? "text-white" : "text-neutral-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-[13px] mb-6 ${
                    plan.popular ? "text-neutral-400" : "text-neutral-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-4xl font-bold tracking-tight ${
                      plan.popular ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-[14px] ${
                        plan.popular ? "text-neutral-400" : "text-neutral-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3.5 mb-8">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        plan.popular ? "text-emerald-400" : "text-neutral-400"
                      }`}
                    />
                    <span
                      className={`text-[14px] ${
                        plan.popular ? "text-neutral-300" : "text-neutral-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link href="/contact">
                <Button
                  className={`w-full h-11 rounded-xl text-[14px] font-medium transition-all duration-300 ${
                    plan.popular
                      ? "bg-white text-neutral-900 hover:bg-neutral-100 shadow-lg"
                      : "bg-neutral-900 text-white hover:bg-neutral-800"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
