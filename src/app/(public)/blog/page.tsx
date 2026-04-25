"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion-wrapper";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

const featuredPost = {
  title: "Why India's Education System Needs an AI Infrastructure Layer",
  excerpt:
    "India has 1.5 million schools and 40,000 colleges. Most still run on spreadsheets and WhatsApp groups. Here's our vision for changing that.",
  category: "Vision",
  date: "Apr 15, 2026",
  readTime: "8 min read",
  author: "Gnaneswar",
  authorRole: "Founder",
};

const posts = [
  {
    title: "How AI Resume Builders Are Changing Campus Placements",
    excerpt:
      "Students at 50+ colleges are using AI to craft resumes that actually get shortlisted. Here's what we've learned.",
    category: "Product",
    date: "Apr 10, 2026",
    readTime: "5 min read",
  },
  {
    title: "The Complete Guide to Automating Your Placement Cell",
    excerpt:
      "A step-by-step playbook for TPOs looking to digitize their entire placement workflow in under 2 weeks.",
    category: "Guide",
    date: "Apr 5, 2026",
    readTime: "12 min read",
  },
  {
    title: "Multi-Language Support: Reaching 500M+ Vernacular Users",
    excerpt:
      "Why we built native Hindi, Tamil, Telugu, and Kannada support — and what it means for EdTech accessibility.",
    category: "Engineering",
    date: "Mar 28, 2026",
    readTime: "6 min read",
  },
  {
    title: "From 0 to 100 Institutions: Our Growth Playbook",
    excerpt:
      "The strategies, mistakes, and breakthroughs from our first year of scaling Gnanadhan across India.",
    category: "Growth",
    date: "Mar 20, 2026",
    readTime: "10 min read",
  },
  {
    title: "Building a Placement Analytics Dashboard That TPOs Actually Use",
    excerpt:
      "We interviewed 30 placement officers to understand what data matters. Here's what we built.",
    category: "Product",
    date: "Mar 15, 2026",
    readTime: "7 min read",
  },
  {
    title: "The State of Campus Hiring in India: 2026 Report",
    excerpt:
      "Key insights from analyzing 10,000+ placement drives across 100+ institutions.",
    category: "Research",
    date: "Mar 8, 2026",
    readTime: "15 min read",
  },
];

const categoryColors: Record<string, string> = {
  Vision: "bg-violet-100 text-violet-700",
  Product: "bg-blue-100 text-blue-700",
  Guide: "bg-emerald-100 text-emerald-700",
  Engineering: "bg-amber-100 text-amber-700",
  Growth: "bg-rose-100 text-rose-700",
  Research: "bg-cyan-100 text-cyan-700",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                Blog
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight mb-6">
                Insights &{" "}
                <span className="text-neutral-400">ideas</span>
              </h1>
              <p className="text-lg text-neutral-500 max-w-2xl leading-relaxed">
                Thoughts on education, technology, AI, and building the future
                of learning in India.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Featured Post */}
        <section className="pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <Link href="#" className="group block">
                <div className="rounded-2xl border border-neutral-200/60 bg-gradient-to-br from-neutral-50 to-white p-8 lg:p-12 hover:shadow-xl hover:shadow-neutral-900/[0.04] hover:border-neutral-300/80 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-6">
                    <Badge
                      className={`${categoryColors[featuredPost.category]} border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full`}
                    >
                      {featuredPost.category}
                    </Badge>
                    <span className="text-[12px] text-neutral-400">
                      Featured
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 tracking-tight mb-4 group-hover:text-neutral-700 transition-colors max-w-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="text-[16px] text-neutral-500 leading-relaxed mb-8 max-w-2xl">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-neutral-200 flex items-center justify-center">
                        <span className="text-[12px] font-semibold text-neutral-600">
                          {featuredPost.author[0]}
                        </span>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-neutral-800">
                          {featuredPost.author}
                        </p>
                        <div className="flex items-center gap-2 text-[12px] text-neutral-400">
                          <span>{featuredPost.date}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {featuredPost.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* Post Grid */}
        <section className="pb-24 lg:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              staggerDelay={0.08}
            >
              {posts.map((post) => (
                <StaggerItem key={post.title}>
                  <Link href="#" className="group block h-full">
                    <article className="h-full rounded-2xl border border-neutral-200/60 bg-white p-6 hover:shadow-lg hover:shadow-neutral-900/[0.03] hover:border-neutral-300/80 transition-all duration-400 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge
                          className={`${categoryColors[post.category] || "bg-neutral-100 text-neutral-600"} border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full`}
                        >
                          {post.category}
                        </Badge>
                      </div>

                      <h3 className="text-[17px] font-semibold text-neutral-900 mb-2.5 leading-snug group-hover:text-neutral-700 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-[14px] text-neutral-500 leading-relaxed mb-6 flex-1">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100">
                        <div className="flex items-center gap-2 text-[12px] text-neutral-400">
                          <span>{post.date}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:text-neutral-600 group-hover:translate-x-0.5 transition-all duration-300" />
                      </div>
                    </article>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
