import { getArticles } from "@/shared/api/catalog";

import { FadeIn, StaggerContainer, StaggerItem } from "@/shared/ui/motion-wrapper";
import { Badge } from "@/shared/ui/badge";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

export default async function BlogPage() {
  const [featuredPost, ...posts] = await getArticles();
  if (!featuredPost) return <p className="pt-32 text-center">No articles published yet.</p>;
  return (
    <>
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
                of learning.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Featured Post */}
        <section className="pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <Link href={"/articles/" + featuredPost.slug} className="group block">
                <div className="rounded-2xl border border-neutral-200/60 bg-gradient-to-br from-neutral-50 to-white p-8 lg:p-12 hover:shadow-xl hover:shadow-primary/15 hover:border-primary/40 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-6">
                    <Badge
                      className="bg-primary/10 text-primary border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    >
                      {featuredPost.tags[0] ?? "Guide"}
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
                          {featuredPost.author.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-neutral-800">
                          {featuredPost.author.name}
                        </p>
                        <div className="flex items-center gap-2 text-[12px] text-neutral-400">
                          <span>{featuredPost.publishedAt}</span>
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
                <StaggerItem key={post.slug}>
                  <Link href={"/articles/" + post.slug} className="group block h-full">
                    <article className="h-full rounded-2xl border border-neutral-200/60 bg-white p-6 hover:shadow-lg hover:shadow-primary/15 hover:border-primary/40 transition-all duration-400 flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge
                          className="bg-primary/10 text-primary border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                        >
                          {post.tags[0] ?? "Guide"}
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
                          <span>{post.publishedAt}</span>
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
    </>
  );
}
