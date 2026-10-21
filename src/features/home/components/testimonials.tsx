"use client";

import { SectionWrapper } from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "The Java & Spring Boot path gave me the hands-on project confidence I needed. I cracked my campus technical interviews after following the structured syllabus.",
    author: "Rahul Verma",
    role: "Associate Software Engineer",
    org: "Placed at Infosys",
    initials: "RV",
  },
  {
    quote:
      "The lesson notes broke down complex recursion and dynamic programming concepts with crystal clarity. The interactive quiz checkpoints keep you honest.",
    author: "Sneha Patel",
    role: "CS Senior",
    org: "NIT Trichy",
    initials: "SP",
  },
  {
    quote:
      "Cleanest, most distraction-free technical guides I've seen. No endless video fluff—just clear architectural mental models, code snippets, and interview questions.",
    author: "Ananya Nair",
    role: "Frontend Developer",
    org: "Placed at Razorpay",
    initials: "AN",
  },
];

export function TestimonialsSection() {
  return (
    <SectionWrapper className="section-padding bg-background relative">
      <div className="container-page relative">
        <SectionHeader
          badge="Student Success"
          title="Loved by"
          gradientText="learners & aspiring engineers"
          subtitle="Real stories from students and graduates who accelerated their technical careers with Gnanadhan."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border bg-card p-7 sm:p-8 shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-[15px] font-normal text-foreground/90 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>
              <div className="flex items-center gap-3.5 pt-4 border-t border-border/60">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-sm shrink-0">
                  {testimonial.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-foreground truncate">
                    {testimonial.author}
                  </p>
                  <p className="text-[12px] text-muted-foreground truncate">
                    {testimonial.role} · <span className="text-primary font-semibold">{testimonial.org}</span>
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
