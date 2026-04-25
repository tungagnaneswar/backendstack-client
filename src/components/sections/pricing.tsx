"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    description: "Perfect for getting started with a single campus.",
    price: "₹4,999",
    period: "/month",
    color: "blue",
    features: [
      "Up to 500 students",
      "Basic career tools",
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
    color: "indigo",
    features: [
      "Up to 5,000 students",
      "Advanced AI features",
      "Full career suite",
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
    color: "violet",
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
    <SectionWrapper className="py-24 lg:py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mb-4">
            Simple, transparent{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">pricing</span>
          </h2>
          <p className="text-[16px] text-slate-500 leading-relaxed">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-gradient-to-b from-indigo-600 to-violet-700 text-white shadow-2xl shadow-indigo-500/30 scale-[1.05] z-10 border-0"
                  : "bg-white border border-slate-200/80 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-amber-400 text-amber-950 hover:bg-amber-400 text-[12px] font-bold px-4 py-1.5 rounded-full shadow-lg border-0 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    MOST POPULAR
                  </Badge>
                </div>
              )}

              <div className="mb-8">
                <h3
                  className={`text-xl font-bold mb-2 ${
                    plan.popular ? "text-white" : "text-slate-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-[14px] mb-6 ${
                    plan.popular ? "text-indigo-100/80" : "text-slate-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-4xl lg:text-5xl font-black tracking-tight ${
                      plan.popular ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-[15px] font-medium ${
                        plan.popular ? "text-indigo-100/60" : "text-slate-400"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular ? "bg-white/20" : "bg-emerald-50"
                    }`}>
                      <Check
                        className={`w-3.5 h-3.5 ${
                          plan.popular ? "text-white" : "text-emerald-600"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[14px] font-medium ${
                        plan.popular ? "text-indigo-50" : "text-slate-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link href="/contact">
                <Button
                  className={`w-full h-12 rounded-2xl text-[15px] font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-xl shadow-indigo-900/10"
                      : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-lg hover:shadow-indigo-500/20"
                  }`}
                >
                  {plan.cta}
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
