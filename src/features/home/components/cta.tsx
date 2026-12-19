"use client";

import { SectionWrapper } from "@/shared/ui/motion-wrapper";
import { Button } from "@/shared/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <SectionWrapper className="container-page mb-16">
      <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-8 sm:p-12 lg:p-16 border border-primary/20 shadow-xl">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-[12px] font-bold text-white tracking-wider uppercase">
              The Open Java Community
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6 leading-[1.15]">
            Master the Java Ecosystem.
            <br />
            <span>From Zero to Production Scale.</span>
          </h2>

          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Join thousands of learners, developers, and engineers mastering Core Java 21, Spring Boot microservices, and JVM internals on BackendStack. 100% free with zero paywalls.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/courses/java">
              <Button
                size="lg"
                className="h-12 px-8 text-[15px] font-semibold rounded-xl bg-white text-teal-950 hover:bg-white/90 shadow-lg transition-all"
              >
                Start Core Java Track
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/jobs">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-[15px] font-semibold rounded-xl bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all"
              >
                Browse Off-Campus Drives
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

