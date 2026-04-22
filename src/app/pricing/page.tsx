"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PricingSection } from "@/components/sections/pricing";
import { FadeIn, SectionWrapper } from "@/components/ui/motion-wrapper";
import { Check, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Can I try Gnanadhan for free?",
    a: "Yes! Our Starter plan comes with a 14-day free trial. No credit card required.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, net banking, credit/debit cards, and bank transfers for annual plans.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Absolutely. You can change your plan at any time. Changes take effect immediately.",
  },
  {
    q: "Do you offer discounts for government institutions?",
    a: "Yes, we offer special pricing for government schools, colleges, and universities. Contact our sales team.",
  },
  {
    q: "Is there a setup fee?",
    a: "No setup fees for Starter and Growth plans. Enterprise plans may include customized onboarding.",
  },
  {
    q: "What's included in the free trial?",
    a: "Full access to all features in the Starter plan for 14 days, including support.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="pt-32 pb-4 lg:pt-40 lg:pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Pricing
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6">
                Invest in{" "}
                <span className="text-neutral-400">your institution&apos;s future</span>
              </h1>
              <p className="text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
                Transparent pricing designed for Indian institutions. Start free
                and scale as your needs grow.
              </p>
            </FadeIn>
          </div>
        </section>

        <PricingSection />

        {/* FAQ */}
        <SectionWrapper className="py-24 lg:py-32 bg-white border-t border-neutral-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                FAQ
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                Common questions
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-neutral-200/60 p-6 hover:border-neutral-300/80 transition-colors duration-300"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-neutral-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-[15px] font-semibold text-neutral-900 mb-2">
                        {faq.q}
                      </h3>
                      <p className="text-[14px] text-neutral-500 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
