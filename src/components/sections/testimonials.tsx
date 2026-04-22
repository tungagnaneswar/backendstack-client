"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Gnanadhan transformed our placement process. We went from spreadsheets to a fully automated system in just 2 weeks.",
    author: "Dr. Priya Sharma",
    role: "Dean of Placements",
    org: "NIT Warangal",
  },
  {
    quote:
      "The AI resume builder alone saved our students hundreds of hours. The quality of applications improved dramatically.",
    author: "Rajesh Kumar",
    role: "Training & Placement Officer",
    org: "VIT Vellore",
  },
  {
    quote:
      "Finally, an EdTech product that understands Indian institutions. The multi-language support was a game changer for us.",
    author: "Anita Desai",
    role: "Principal",
    org: "DPS Bangalore",
  },
];

export function TestimonialsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight">
            Loved by{" "}
            <span className="text-neutral-400">educators everywhere</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-neutral-200/60 bg-white p-8 hover:shadow-lg hover:shadow-neutral-900/[0.03] hover:border-neutral-300/80 transition-all duration-400"
            >
              <Quote className="w-8 h-8 text-neutral-200 mb-6" />
              <blockquote className="text-[15px] text-neutral-600 leading-relaxed mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
                  <span className="text-[13px] font-semibold text-neutral-600">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-neutral-900">
                    {testimonial.author}
                  </p>
                  <p className="text-[12px] text-neutral-500">
                    {testimonial.role}, {testimonial.org}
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
