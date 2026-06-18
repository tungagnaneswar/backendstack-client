"use client";

import { SectionWrapper } from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Gnanadhan transformed our career success process. We went from spreadsheets to a fully automated system in just 2 weeks.",
    author: "Dr. Priya Sharma",
    role: "Dean of Career Success",
    org: "NIT Warangal",
    color: "from-blue-500 to-indigo-500",
    chipBg: "bg-blue-500/10",
  },
  {
    quote:
      "The AI resume builder alone saved our students hundreds of hours. The quality of applications improved dramatically.",
    author: "Rajesh Kumar",
    role: "Training & Career Officer",
    org: "VIT Vellore",
    color: "from-violet-500 to-purple-500",
    chipBg: "bg-violet-500/10",
  },
  {
    quote:
      "Finally, an EdTech product that understands modern educational institutions. The multi-language support was a game changer for us.",
    author: "Anita Desai",
    role: "Principal",
    org: "DPS Bangalore",
    color: "from-emerald-500 to-teal-500",
    chipBg: "bg-emerald-500/10",
  },
];

export function TestimonialsSection() {
  return (
    <SectionWrapper className="section-padding bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,oklch(0.55_0.22_270_/_0.04),transparent_50%),radial-gradient(circle_at_90%_80%,oklch(0.55_0.22_300_/_0.03),transparent_50%)]" />

      <div className="container-page relative">
        <SectionHeader
          badge="Testimonials"
          title="Loved by"
          gradientText="educators everywhere"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="group relative rounded-[var(--card-radius-lg)] border border-border bg-card p-8 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 hover:border-primary/40 transition-all duration-400"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className={`absolute top-8 right-8 p-3 rounded-2xl ${testimonial.chipBg}`}>
                <Quote className={`w-6 h-6 bg-gradient-to-br ${testimonial.color} bg-clip-text text-transparent opacity-40 group-hover:opacity-100 transition-opacity`} />
              </div>
              <blockquote className="text-[16px] font-medium text-foreground/80 leading-relaxed mb-8 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-[15px] font-bold text-white">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-[15px] font-bold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-[13px] font-medium text-muted-foreground">
                    {testimonial.role}
                  </p>
                  <p className="text-[12px] font-bold text-primary uppercase tracking-tight mt-0.5">
                    {testimonial.org}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
