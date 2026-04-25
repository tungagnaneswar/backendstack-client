"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-indigo-950 relative overflow-hidden rounded-[3rem] mx-4 mb-12 shadow-2xl shadow-indigo-900/40">
      {/* Background patterns and orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/30 to-transparent rounded-full blur-[100px]" />
      <div className="absolute -bottom-24 -right-24 w-[400px] h-[400px] bg-gradient-to-tl from-violet-500/20 to-transparent rounded-full blur-[80px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_70%)]" />

      <div className="relative max-w-4xl mx-auto px-6 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 mb-8 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-[13px] font-bold text-indigo-100 tracking-wide uppercase">
            Join the Revolution
          </span>
        </div>
        
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-8 leading-[1.1]">
          Start with one campus.
          <br />
          <span className="bg-gradient-to-r from-indigo-300 via-violet-200 to-white bg-clip-text text-transparent">
            Scale nationwide.
          </span>
        </h2>
        
        <p className="text-lg sm:text-xl text-indigo-100/70 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          Join hundreds of institutions already transforming education with
          Gnanadhan. Get started in minutes and build the future.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/contact">
            <Button
              size="lg"
              className="h-14 px-10 text-[16px] font-bold rounded-2xl bg-white text-indigo-900 hover:bg-indigo-50 shadow-2xl shadow-white/10 hover:shadow-white/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-[16px] font-bold rounded-2xl bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Talk to Sales
            </Button>
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
