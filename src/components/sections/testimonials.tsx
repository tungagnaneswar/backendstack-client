"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Gnanadhan transformed our career success process. We went from spreadsheets to a fully automated system in just 2 weeks.",
    author: "Dr. Priya Sharma",
    role: "Dean of Career Success",
    org: "NIT Warangal",
    color: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-50/50",
  },
  {
    quote:
      "The AI resume builder alone saved our students hundreds of hours. The quality of applications improved dramatically.",
    author: "Rajesh Kumar",
    role: "Training & Career Officer",
    org: "VIT Vellore",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-50/50",
  },
  {
    quote:
      "Finally, an EdTech product that understands modern educational institutions. The multi-language support was a game changer for us.",
    author: "Anita Desai",
    role: "Principal",
    org: "DPS Bangalore",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50/50",
  },
];

export function TestimonialsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(79,70,229,0.02),transparent_50%),radial-gradient(circle_at_90%_80%,rgba(139,92,246,0.02),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight">
            Loved by{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">educators everywhere</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className={`group relative rounded-3xl border border-slate-200/60 bg-white p-8 hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-100 transition-all duration-400`}
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className={`absolute top-8 right-8 p-3 rounded-2xl ${testimonial.bgColor}`}>
                <Quote className={`w-6 h-6 bg-gradient-to-br ${testimonial.color} bg-clip-text text-transparent opacity-40 group-hover:opacity-100 transition-opacity`} />
              </div>
              <blockquote className="text-[16px] font-medium text-slate-700 leading-relaxed mb-8 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center shadow-lg shadow-indigo-500/20`}>
                  <span className="text-[15px] font-bold text-white">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="text-[15px] font-bold text-slate-900">
                    {testimonial.author}
                  </p>
                  <p className="text-[13px] font-medium text-slate-500">
                    {testimonial.role}
                  </p>
                  <p className="text-[12px] font-bold text-indigo-500 uppercase tracking-tight mt-0.5">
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
