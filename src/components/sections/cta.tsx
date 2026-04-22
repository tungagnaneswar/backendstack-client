"use client";

import { SectionWrapper } from "@/components/ui/motion-wrapper";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-neutral-950 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gradient-to-br from-violet-900/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-gradient-to-tl from-blue-900/10 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
          Start with one campus.
          <br />
          <span className="text-neutral-400">Scale nationwide.</span>
        </h2>
        <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Join hundreds of institutions already transforming education with
          Gnanadhan. Get started in minutes.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button
              size="lg"
              className="h-12 px-8 text-[15px] font-medium rounded-2xl bg-white text-neutral-900 hover:bg-neutral-100 shadow-xl shadow-white/10 transition-all duration-300"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-[15px] font-medium rounded-2xl border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white hover:border-neutral-600 transition-all duration-300"
            >
              Talk to Sales
            </Button>
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
