import { getAllArticles } from "@/content/articles";
import Link from "next/link";
import { BookOpen, Clock, Calendar, ArrowRight, User, Hash } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function LearnPage() {
  const articles = getAllArticles();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-neutral-100 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-[1.1] mb-6">
              Learn Java Programming
            </h1>
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed">
              Master Java from absolute basics to advanced enterprise patterns. 
              Crystal clear explanations, real-world analogies, and interview-focused insights.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <Link 
                key={article.slug} 
                href={`/learn/${article.slug}`}
                className="group flex flex-col bg-white rounded-3xl border border-neutral-200/60 overflow-hidden hover:shadow-xl hover:shadow-neutral-200/40 hover:-translate-y-1 transition-all duration-300 ease-out"
              >
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-[13px] font-bold text-neutral-600 group-hover:bg-violet-100 group-hover:text-violet-700 transition-colors">
                      {index + 1}
                    </span>
                    <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      {article.category}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-neutral-900 tracking-tight mb-3 group-hover:text-violet-600 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-[15px] text-neutral-500 leading-relaxed mb-8 flex-1 line-clamp-3">
                    {article.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-neutral-100">
                    <div className="flex items-center gap-4 text-[13px] text-neutral-400 font-medium">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {article.readTime}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4" />
                        {article.sections.length} topics
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
