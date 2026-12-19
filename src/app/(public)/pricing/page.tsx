import { getPlans } from "@/shared/api/catalog";

import { PricingSection } from "@/features/home/components/pricing";
import { FadeIn, SectionWrapper } from "@/shared/ui/motion-wrapper";
import { HelpCircle } from "lucide-react";

export default async function PricingPage() {
  const plans = await getPlans();
  const faqs = [
    {
      q: "How long does each plan last?",
      a: plans.map(plan => plan.display_name + " runs for " + plan.duration_days + " days.").join(" "),
    },
    {
      q: "How can I ask about a plan?",
      a: "Use the contact link on the plan card and include the plan name in your message.",
    },
  ];
  return (
    <>
      <section className="pt-32 pb-4 lg:pt-40 lg:pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-[13px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Pricing
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
              Choose your{" "}
              <span className="text-muted-foreground">learning plan</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Compare access periods, prices and learning resources.
            </p>
          </FadeIn>
        </div>
      </section>

      <PricingSection plans={plans} />

      {plans.length > 0 && (
      <SectionWrapper className="py-24 lg:py-32 bg-muted/20 border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[13px] font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Common questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors duration-300 text-card-foreground"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-[15px] font-semibold text-foreground mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-[14px] text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
      )}
    </>
  );
}
